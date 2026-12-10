# mixav.py <dir_frames> <out.mp4> : monta el vídeo (timestamps reales de cada fotograma) y el SONIDO real del juego a partir del registro de eventos de audio (audlog.json)
import json,sys,os,glob,subprocess,numpy as np
d=os.path.abspath(sys.argv[1]); out=sys.argv[2]; WWW='/workspace/allatu_v11/www/'
ts=json.load(open(d+'/ts.json')); fr=sorted(glob.glob(d+'/f*.jpg'))[:len(ts)]; log=json.load(open(d+'/audlog.json'))
t0=ts[0]; dur=ts[-1]-t0+1.2; SR=44100
L=[]
for i,f in enumerate(fr):
    du=(ts[i+1]-ts[i]) if i+1<len(fr) else 1.2; L.append(f"file '{f}'\nduration {max(du,0.02):.3f}")
L.append(f"file '{fr[-1]}'"); open(d+'/list.txt','w').write('\n'.join(L)+'\n')
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',d+'/list.txt','-vf','scale=1024:576,fps=25,format=yuv420p','-c:v','libx264','-crf','23',d+'/v.mp4'],check=True)
cache={}
def dec(f):
    if f not in cache:
        raw=subprocess.run(['ffmpeg','-loglevel','error','-i',WWW+f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
        cache[f]=np.frombuffer(raw,dtype=np.float32).reshape(-1,2)
    return cache[f]
N=int(dur*SR); mix=np.zeros((N,2),dtype=np.float32)
voices={}; fails=[e['f'] for e in log if e['e']=='fail']
for e in log:
    k=e['e']; v=voices.get(e.get('id'))
    if k=='start': voices[e['id']]=dict(f=e['f'],t=e['t']-t0,vol=e['vol'],off=e['off'],dur=e['dur'],loop=e['loop'],env=[(e['t']-t0,e['vol'])],stop=None)
    elif k=='gain' and v: v['env'].append((e['t']-t0,e['to'],e['ramp']))
    elif k=='stop' and v and v['stop'] is None: v['stop']=(e['t']-t0,e['fade'])
used=0
for v in voices.values():
    if v['f'] in fails or v['t']>dur: continue
    try: a=dec(v['f'])
    except Exception as ex: print('no se pudo decodificar',v['f']); continue
    s0=int(v['off']*SR); a=a[s0:s0+int(v['dur']*SR)] if v['dur'] else a[s0:]
    ts0=v['t']; i0=int(ts0*SR)
    if v['loop']:
        reps=int((N-max(i0,0))/len(a))+2; a=np.tile(a,(reps,1))
    n=min(len(a),N-i0)
    if n<=0: continue
    seg=a[:n].astype(np.float32).copy()
    # envolvente de ganancia (rampas lineales)
    t=np.arange(n)/SR+ts0; g=np.full(n,v['env'][0][1],dtype=np.float32); cur=v['env'][0][1]; last=ts0
    for ev in v['env'][1:]:
        tt,to,rp=ev; m=(t>=tt)&(t<tt+rp); g[t>=tt+rp]=to
        if m.any(): g[m]=cur+(to-cur)*(t[m]-tt)/rp
        cur=to
    if v['stop']:
        st,fd=v['stop']; fd=max(fd,0.02); m=(t>=st)&(t<st+fd); g[m]*=1-(t[m]-st)/fd; g[t>=st+fd]=0
    seg*=g[:,None]; j=max(i0,0); mix[j:j+n]+=seg[(j-i0):]; used+=1
mix=np.tanh(mix*0.9)/0.9 if abs(mix).max()>1 else mix
pcm=(np.clip(mix,-1,1)*32767).astype('<i2'); open(d+'/a.raw','wb').write(pcm.tobytes())
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i',d+'/a.raw','-c:a','aac','-b:a','160k',d+'/a.m4a'],check=True)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',d+'/v.mp4','-i',d+'/a.m4a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart',out],check=True)
print('voces',used,'/',len(voices),'fallos',fails,'duración',round(dur,1),'->',out)
