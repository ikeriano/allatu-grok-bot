import json,sys,glob,subprocess
d,o=sys.argv[1],sys.argv[2]; ts=json.load(open(d+'/ts.json')); import os; d=os.path.abspath(d); fr=sorted(glob.glob(d+'/f*.jpg'))[:len(ts)]
L=[]
for i,f in enumerate(fr):
    du=(ts[i+1]-ts[i]) if i+1<len(fr) else 1.5
    L.append(f"file '{f}'\nduration {max(du,0.02):.3f}")
L.append(f"file '{fr[-1]}'")
open(d+'/list.txt','w').write('\n'.join(L)+'\n')
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',d+'/list.txt','-vf','scale=1024:576,fps=25,format=yuv420p','-c:v','libx264','-crf','23',o],check=True)
print(o, ts[-1]-ts[0])
