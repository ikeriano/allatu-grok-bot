import json,subprocess,os,sys,unicodedata,re
sys.path.insert(0,'/workspace/allatu_v11/tools'); from lineas import L,NOMBRES
W='/workspace/allatu_v11/www'; P='/home/box/tools/piperenv/bin/piper'; PM='/workspace/piper/'
V={'J':('es_ES-davefx-medium',None,0.95),'B':('es_ES-carlfm-x_low',None,1.05),'F':('es_ES-sharvard-medium','1',1.0),'M':('es_ES-sharvard-medium','0',0.95)}
for v in V.values(): assert v[0].startswith('es_ES')
def slug(t): t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)!='Mn'); return re.sub(r'[^a-z0-9]+','_',t).strip('_')
def tts(who,text,dst):
    if os.path.exists(dst): return
    m,spk,ls=V[who]; tmp='/tmp/allatu11_%s.wav'%os.getpid()
    subprocess.run([P,'-m',PM+m+'.onnx','-f',tmp,'--length_scale',str(ls)]+(['-s',spk] if spk else []),input=text.encode(),capture_output=True,check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af','silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5','-ac','1','-ar','22050','-b:a','40k',dst],check=True)
def dur(f): return round(float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip()),3)
os.makedirs(W+'/audio/x',exist_ok=True); os.makedirs(W+'/audio/nombres',exist_ok=True)
TX={};WHO={};DUR={}
for k,(w,t) in L.items():
    d=W+'/audio/x/'+k+'.mp3'; tts(w,t,d); TX[k]=t; WHO[k]=w; DUR[k]=dur(d)
# x_ lines spoken by Jesús also go to audio/voz so juego.js habla() can play them
import shutil
for k in L:
    if k.startswith('x_'): shutil.copyfile(W+'/audio/x/'+k+'.mp3', W+'/audio/voz/'+k+'.mp3')
NV=[]
for n in NOMBRES:
    s=slug(n); d=W+'/audio/nombres/'+s+'.mp3'; tts('J',n+'.',d); NV.append(s)
open(W+'/js/extras_voz.js','w').write('// v1.1 🆕 voces Piper es_ES (davefx=Jesús, carlfm=banquero, sharvard=Marga/voz en off y Rober)\nwindow.TX2='+json.dumps(TX,ensure_ascii=False)+';\nwindow.WHO2='+json.dumps(WHO)+';\nwindow.DUR2='+json.dumps(DUR)+';\nwindow.NVOZ='+json.dumps(NV)+';\n'
 +'Object.assign(window.TX||(window.TX={}),Object.fromEntries(Object.entries(window.TX2).filter(([k])=>k.startsWith("x_"))));\n')
print('ok',len(TX),len(NV))
