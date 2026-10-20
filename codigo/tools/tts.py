import json,wave,subprocess,os
from piper import PiperVoice, SynthesisConfig
P='/workspace/piper/';VS={}
def vo(m):
  if m not in VS: VS[m]=PiperVoice.load(P+m+'.onnx')
  return VS[m]
D,S,CF='es_ES-davefx-medium','es_ES-sharvard-medium','es_ES-carlfm-x_low'
VOX={'jesus':(D,None,0.95,0.0)}
for k,v in VOX.items(): assert v[0].startswith('es_ES')
out='/workspace/allatu_10/www/audio/voz/';os.makedirs(out,exist_ok=True)
for j in json.load(open('voces.json')):
  dst=out+j['id']+'.mp3'
  if os.path.exists(dst): continue
  m,spk,ls,semi=VOX['jesus']
  with wave.open('/tmp/s.wav','wb') as w: vo(m).synthesize_wav(j['text'],w,syn_config=SynthesisConfig(speaker_id=spk,length_scale=ls,noise_scale=0.6,noise_w_scale=0.75))
  fr=2**(semi/12);af=f'asetrate={22050*fr:.1f},aresample=22050,atempo={1/fr:.4f},' if semi else ''
  subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/s.wav','-af',af+'silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5','-ac','1','-ar','22050','-b:a','40k',dst],check=True)
print('ok')
