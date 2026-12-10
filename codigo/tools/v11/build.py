import os,sys,zipfile,subprocess,shutil
sys.path.insert(0,'/workspace/menu_unificado'); from axml_vc import bump_version_code
ORIG='orig/AllaTu-1.0.apk'; W='/workspace/allatu_v11/apk'; os.makedirs(W,exist_ok=True)
T='/home/box/tools/android-14'; env=dict(os.environ,PATH=T+':/home/box/tools/jdk-17.0.21+9/bin:'+os.environ['PATH'])
kv=dict(l.strip().split('=',1) for l in open('/workspace/_keys/allatu-grok-bot.env') if '=' in l)
un=W+'/unsigned.apk'; zi=zipfile.ZipFile(ORIG); zo=zipfile.ZipFile(un,'w')
for it in zi.infolist():
    n=it.filename
    if n.startswith('META-INF/') and n.split('/')[-1].split('.')[-1] in ('SF','RSA','DSA','EC','MF'): continue
    if n.startswith('assets/www/'): continue
    d=zi.read(n)
    if n=='AndroidManifest.xml':
        r=bump_version_code(d,1); d,old,new=r; print('versionCode',old,'->',new)
        a='1.0'.encode('utf-16-le'); b='1.1'.encode('utf-16-le'); assert d.count(a)>=1; d=d.replace(a,b,1); print('versionName 1.0 -> 1.1')
    zo.writestr(it,d,compress_type=it.compress_type)
for root,_,fs in os.walk('www'):
    for f in sorted(fs):
        p=os.path.join(root,f); arc='assets/'+p
        ct=zipfile.ZIP_STORED if f.endswith(('.mp3','.mp4','.jpg','.png','.webp','.ogg')) else zipfile.ZIP_DEFLATED
        zo.write(p,arc,compress_type=ct)
zo.close()
al=W+'/aligned.apk'; subprocess.run(['zipalign','-p','-f','4',un,al],check=True,env=env); os.remove(un)
out=W+'/AllaTu-1.1-PRUEBA.apk'
env['KSP']=kv['KS_PASS']
subprocess.run(['apksigner','sign','--ks','/workspace/_keys/allatu-grok-bot.jks','--ks-pass','env:KSP','--key-pass','env:KSP','--ks-key-alias',kv['KEY_ALIAS'],'--out',out,al],check=True,env=env); os.remove(al)
print(subprocess.run(['apksigner','verify','--print-certs',out],capture_output=True,text=True,env=env).stdout[:400])
print(subprocess.run(['aapt2','dump','badging',out],capture_output=True,text=True,env=env).stdout.splitlines()[0])
print(os.path.getsize(out)/1e6,'MB')
