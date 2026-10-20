# Frases de Jesús sacadas de las transcripciones del DVD (allatu_ref/txt). Solo se corrigen errores obvios del reconocimiento de voz.
import json
U='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
D={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'}
C={1:'ciento',2:'doscientos',3:'trescientos',4:'cuatrocientos',5:'quinientos',6:'seiscientos',7:'setecientos',8:'ochocientos',9:'novecientos'}
def n3(n):
  if n<30: return U[n]
  if n<100: return D[n//10]+('' if n%10==0 else ' y '+U[n%10])
  if n==100: return 'cien'
  return C[n//100]+('' if n%100==0 else ' '+n3(n%100))
def num(n):
  if n<1000: return n3(n)
  m,r=divmod(n,1000); a=n3(m)
  if a.endswith('veintiuno'): a=a[:-3]+'ún'
  elif a.endswith('uno'): a=a[:-1]
  a='mil' if m==1 else a+' mil'
  return a+('' if r==0 else ' '+n3(r))
def fmt(n): return f'{n:,}'.replace(',','.')
# ofertas posibles (redondeo del juego)
def ofertas():
  s=set(range(100,1000,50))|set(range(1000,10000,100))|set(range(10000,50000,500))|set(range(50000,300001,5000))
  return sorted(s)
L={}
L['menu_1']='¿Estás listo para jugar? Si es así, selecciona Empezar el juego.'
L['bienv']='Bienvenidos a la edición en DVD de Allá tú. A partir de ahora, desde tu casa podrás jugar y ganar enormes cantidades de dinero. Así que, buena suerte y que comience el juego.'
L['elige_solo']='Lo primero que debes de hacer es escoger una caja entre los números 1 y 20. Esta caja te la quedarás durante todo el juego, así que si tienes algún número de la suerte, ¿cuál vas a elegir?'
L['elige_j1']='Adelante, jugador 1. Elige una de las 20 cajas. Esta será tuya durante todo el juego.'
L['elige_j2']='Jugador 2, elige la caja que más te guste y que comience el juego.'
CAJA={1:'Parece que empezamos bien con la caja 1. Ahora elige 3 cajas para comenzar la primera ronda.',
2:'Aquí está la caja número 2, que será tuya hasta que termine el juego. Bien, pues adelante y abre 3 cajas, que comience la negociación.',
3:'¿Piensas que la caja número 3 contiene mogollón de dinero? Abre 3 cajas y empecemos a negociar.',
4:'Esta es la caja número 4 y es toda tuya. Abre 3 cajas y que comience el juego.',
5:'La caja número 5 es tuya para siempre. Bueno, en todo caso hasta que termine el juego. Así que comienza el juego y abre 3 cajas.',
6:'Caja número 6, ¿te la quedas tú? Espero que lleve algo grande. Vamos a empezar a negociar abriendo 3 cajas.',
7:'Mmm, el 7 de la suerte es una de mis cajas favoritas. Ahora abre las primeras 3 cajas para empezar la primera ronda.',
8:'Caja número 8, muy bien. Vamos a seguir el juego y abrir 3 cajas.',
9:'Caja número 9. Ahora abre 3 cajas para comenzar la primera ronda.',
10:'¿Crees que la caja número 10 contiene un montón de dinero? Quizás. De todas maneras, es hora de elegir las primeras 3 cajas.',
11:'Número 11, adelante. Abre 3 cajas para comenzar a negociar.',
12:'Caja número 12, esperemos que sea buena. Ahora sigue adelante y elige las primeras 3 cajas para la primera ronda.',
13:'Caja número 13, da miedo, ¿eh? Tal vez sea la de la suerte para ti. Ahora elige 3 cajas para comenzar la primera ronda.',
14:'Caja número 14. Ahora puedes abrir las primeras 3 cajas para comenzar el juego.',
15:'Tienes la caja número 15, la niña bonita. Buena suerte. Ahora sigue adelante y elige las 3 primeras cajas.',
16:'La caja número 16, justo la que yo estaba pensando. Ahora elige 3 cajas para abrir y empezaremos a negociar.',
17:'Número 17, pesa bastante, debe contener algo grande. Ahora hay que elegir 3 cajas más, adelante.',
18:'Número 18, ¿habrá mogollón de dinero? Sólo hay una manera de saberlo, así que vamos a elegir las primeras 3 cajas para abrir.',
19:'Esta es tu caja, la número 19. Ahora vamos a elegir las primeras 3 cajas de la primera ronda.',
20:'Caja número 20, podría ser buena. Veamos si te sonríe la suerte después de las primeras 3 cajas.'}
for k,v in CAJA.items(): L[f'caja_{k}']=v
RS=['Bueno, ya sabes lo que hay que hacer. Es hora de escoger 3 cajas más.','Esperemos que todas sean cantidades bajas. Elige 3 cajas más.',
'Puede que la siguiente oferta sea demasiado buena para rechazarla. O puede que no. Es hora de escoger 3 cajas más.',
'Todavía quedan algunas cifras buenas por ahí. Es hora de escoger 3 cajas más.','Ya estamos en pleno juego. Elige 3 más.',
'3 más hasta la siguiente oferta. Sigue adelante y escoge cuidadosamente.','¿Te sientes afortunado? Esperemos que sí. Es hora de escoger 3 cajas más.']
for i,t in enumerate(RS): L[f'ronda_{i}']=t
for j in (1,2):
  for i,t in enumerate([f'3 más por abrir, jugador {j}. Esperemos que todas sean cantidades bajas.',f'Elige las siguientes 3 cajas, jugador {j}. Y que sean cantidades bajas.',
   f'Jugador {j}, es hora de eliminar 3 cajas más.',f'Vamos avanzando, jugador {j}. Quedan 3 por abrir.',f'Ya estamos en pleno juego, jugador {j}. Elige 3 más.',
   f'Vamos por las últimas cajas, jugador {j}. Ya sabes lo que hay que hacer. Hay que escoger 3 cajas más.']): L[f'ronda_j{j}_{i}']=t
# llamadas del banquero: [entrada, al teléfono, presentación de la oferta]
LL=[['Bueno, ya se han abierto las tres primeras. Bien hecho, no va mal la jugada, ¿eh? Pero veamos qué piensa el banquero.','¿Qué piensa el banquero? Sí.','Esto es lo que piensa el banquero.'],
['Aún queda mucho juego por delante. Veamos cuánto dinero está dispuesto a ofrecerte el banquero en este momento. Vamos allá.','Dígame. Sí, vale.','¿Quieres saberlo? Esta es la oferta.'],
['Esto se está poniendo interesante, ¿eh? Veamos si nos interesa la siguiente oferta.','¿Sí? Claro. Muy bien, perfecto.','Esta es la oferta.'],
['Esta es la primera ronda y todavía queda mucha pasta en este panel. Así que veamos cuánto nos ofrece el banquero.','¿Vale? Sí. Muy bien.','Oferta del banquero.'],
['Se nos han ido algunas cajas importantes. Pero veamos qué oferta tiene el banquero para ti.','Sí. Sí, lo sé.','Esta es tu oferta.'],
['Déjame decirte que estás poniendo a prueba al banquero.','Sí. Muy bien.','Te lo dije. Está dispuesto a pagarte.'],
['Hemos abierto seis cajas. Hemos completado dos rondas. Veamos lo que piensa el banquero de tus posibilidades en este momento.','Sí.','Esta es la oferta.'],
['¿Cuánto crees que ofrecerá el banquero ahora? Ni idea. Pues vamos a enterarnos.','Sí. Yo ya lo sé.','¿Quieres saberlo? Esta es la oferta.'],
['¿Será regular, será buena, será fantástica? Ahora mismo lo sabemos.','Sí.','La oferta es...'],
['Esta ronda no pasará a la historia del programa. Pero el juego todavía no ha terminado. Veamos cuál es la oferta.','Sí. Perfecto.','Esta es la oferta.'],
['No está nada mal. Vamos a ver qué ofrece el banquero esta vez.','Sí. Perfecto.','Tu oferta es...'],
['Creo que el banquero le ha dado algo en qué pensar. Veamos qué nos ofrece.','Sí.','Ha pensado y esta es tu oferta.'],
['Hemos pasado el ecuador, así que buen trabajo. Pero aquí no hay tiempo para descansar, lo sabes. Viene una oferta.','¿Preparado? Allá va. Sí.','La oferta es...'],
['Enseguida vamos a escuchar una oferta. ¿Será suficientemente buena? ¿La vas a aceptar? Veámoslo.','Sí.','Sí, esta es tu oferta.'],
['Hemos eliminado tres más. Veamos cómo de interesante es esta oferta.','Sí.','Allá va la oferta.'],
['Todavía tienes la oportunidad de llevarte algo grande. No te dejes seducir por el banquero. ¿De acuerdo? Vamos allá.','Sí. Muy bien.','Oferta.'],
['Esa ha sido una ronda bastante buena. Veamos cuál es la oferta.','Dígame. Sí.','Esta es tu oferta.'],
['¿Cómo van esos nervios? Va a sonar el teléfono.','Hola. Dígame. Ok.','Esta es la oferta del banquero.'],
['Te dije que esto no había terminado. ¿Qué estará pensando el banquero en este momento? Vamos a averiguarlo.','¿Sí? Ok. Gracias.','Esta es la oferta para ti.']]
for i,(a,b,c) in enumerate(LL): L[f'ban_{i}_a']=a; L[f'ban_{i}_b']=b; L[f'ban_{i}_c']=c
L['vendes']='¿Vendes o no vendes?'
L['acepta']='¿Aceptas la oferta? Muy bien, trato hecho. Pero yo siento mucha curiosidad por saber lo que había dentro de tu caja. Vamos a abrirla.'
for j in (1,2): L[f'acepta_j{j}']=f'Oferta aceptada, jugador {j}. Enhorabuena, llegaste al final. Ahora toca descubrir lo que había dentro de tu caja.'
L['espera_j1']='Está bien, jugador 1, ponte cómodo y veamos si el jugador 2 termina llevándose más que tú.'
L['espera_j2']='Bueno, jugador 2, ahora podrás observar cómo el jugador 1 negocia con el banquero.'
L['cambio']='Solamente quedan dos cajas. ¿Vas a quedarte con la tuya o vas a cambiarla por la última que queda? Tú eliges.'
for j in (1,2): L[f'cambio_j{j}']=f'Bueno, jugador {j}, solamente quedan dos cajas. ¿Vas a quedarte con la tuya o vas a cambiarla por la última que queda? Tú eliges.'
L['quedo']='De acuerdo, has decidido quedarte con tu caja. Esperemos que sea buena.'
L['cambia']='Vale, has cambiado tu caja por la última que queda. Veamos cómo termina esto.'
L['dos']='Aquí están las dos cifras de dinero restantes.'
L['final']='¿Cómo te sientes? Bien, abramos la última caja y veamos lo que has ganado.'
F={'f600':'Bien hecho. Has ganado los 600.000. Así se juega. Enhorabuena.','fexc':'¡Excelente! Has hecho bien en desprenderte de tu caja, bien hecho.',
'fneg':'Una buena negociación. Estarás contento con el resultado, ¿eh?','fpoco':'Bien, pues has terminado con un poquito más de lo que valía tu caja, así que diría que has tomado una buena decisión.',
'fnodeb':'Oh, probablemente no debiste haber aceptado esta oferta. De todos modos, enhorabuena.','fafort':'Ha sido una selección afortunada. Este trato ha ido a tu favor. Bien hecho.',
'fcambio_mal':'El trato que has hecho no está mal, pero quizás no deberías haber cambiado tu caja.','fvaya':'¡Vaya! Qué mala suerte. Me parece que hubiera sido mejor quedarte con tu caja.',
'fcampeon':'Elegiste bien tus cajas y has jugado como un campeón. Así se hace.','fsuerte':'Parece ser que la suerte no te ha sonreído esta vez. Quizá la próxima.',
'fmala':'Oh, mala suerte. Qué se le va a hacer, pero no te preocupes. Tendrás más suerte en el próximo juego.','fasi':'Bueno, así es cómo funciona la cosa. Y esta vez no te ha ido mal, ¿verdad? Buen trabajo.',
'fmas':'Te llevas más de lo que tenías cuando empezaste, así que buen trabajo.','fsudar':'Ha sido una negociación emocionante. Has hecho sudar al banquero y ahora el dinero es tuyo. Felicidades.'}
L.update(F)
L['ganador']='Los dos habéis jugado hasta el final, y el ganador es...'
L['gana_j1']='Enhorabuena, jugador 1.'
L['gana_j2']='¡Jugador 2, has ganado! ¡Enhorabuena!'
L['adios']='Gracias por jugar Allá tú. Vuelve pronto para jugar de nuevo. Chao.'
L['adios2']='Ha sido un placer jugar con todos vosotros. Nos veremos de nuevo en el próximo juego. Chao.'
COMO=['Supongo que ya conoces nuestro programa, pero en esta versión se juega algo diferente, así que presta atención mientras te explico cómo se hace.',
'Para comenzar el juego, debes escoger una caja. Una vez que hayas elegido tu caja, esta será tuya durante todo el juego.',
'Cada caja contiene una cifra de dinero desde 10 céntimos hasta 600.000 euros. Pero no te diremos lo que hay dentro de tu caja hasta que finalice el juego, o si decides aceptar una oferta y la vendes.',
'Una vez hayas elegido la caja que vas a quedarte, tendrás que escoger otras cajas. Cada caja que escojas se abrirá, revelando lo que hay dentro.',
'Después de cada ronda de selección de cajas, el banquero ofrecerá comprar tu caja por una cantidad de dinero. Las ofertas serán siempre diferentes y dependerán de las cantidades de dinero que hayas eliminado del juego hasta ese momento. Por supuesto, el objetivo es eliminar las cantidades más pequeñas.',
'Cada vez que te propongamos una oferta, tendrás que contestar una pregunta muy importante. Y la pregunta es: ¿vendes o no vendes?',
'Si rechazas todas las ofertas a lo largo de todo el juego, al final quedarán solo dos cajas. Podrás quedarte la caja que tienes o cambiarla por la última del juego. En este momento, habrá una probabilidad del 50% de que tu caja tenga una u otra de las dos cifras de dinero que queden por descubrir. Será tu última oportunidad para cambiar de parecer.',
'Cada jugador o equipo, básicamente, jugará su propio juego. Cada uno elige su propia caja, elimina otras cajas y decide aceptar o rechazar las ofertas. El ganador será el jugador con la cantidad más alta al final del juego.',
'Así que eso es todo. No perdamos más tiempo. Vamos a jugar Allá tú.']
for i,t in enumerate(COMO): L[f'como_{i}']=t
HIST=[('¡Hola! Soy Jesús Vázquez, y te voy a contar la historia de Allá tú.','<b>¡Hola!</b> Soy Jesús Vázquez y te voy a contar la historia de <b>¡Allá tú!</b>'),
('Allá tú se estrenó en Telecinco el 26 de enero de 2004, de lunes a viernes por la tarde. Lo producía Gestmusic, y lo presentaba yo.','Se estrenó en <b>Telecinco</b> el <b>26 de enero de 2004</b>, de lunes a viernes por la tarde. Lo producía <b>Gestmusic</b> y lo presentaba <b>Jesús Vázquez</b>.'),
('Es la versión española de Deal or No Deal, el formato de cajas creado por la productora neerlandesa Endemol, la misma de Gran Hermano.','Es la versión española de <b>Deal or No Deal</b>, el formato creado por la productora neerlandesa <b>Endemol</b> (la de Gran Hermano).'),
('Todo el mundo lo llamaba el juego de las cajitas, y la cabecera decía: euros, euros, dubidú; si no los quieres, ¡allá tú!','Todo el mundo lo llamaba <b>«el juego de las cajitas»</b>, y la cabecera decía: <i>«Euros, euros, dubidú; si no los quieres, ¡allá tú!»</i>'),
('Cuando yo no podía estar, me sustituyeron Arturo Valls en el verano de 2005 y Silvia Jato en el otoño de 2006.','Le sustituyeron <b>Arturo Valls</b> (verano de 2005) y <b>Silvia Jato</b> (otoño de 2006).'),
('El premio máximo era de 600.000 euros. Las dos peores cajas, la de diez céntimos y la de cincuenta céntimos, se ganaron los motes de el ojo y el oso, por cómo se veían en el panel.','El premio máximo era de <b>600.000 €</b>. Las cajas de <b>0,10 €</b> y <b>0,50 €</b> se ganaron los motes de <b>«el ojo»</b> y <b>«el oso»</b> por cómo se veían en el panel.'),
('El 19 de junio de 2007, después de más de 3 años y 885 programas, Gilbert, un concursante de Tarragona, se llevó los 600.000 euros.','El <b>19 de junio de 2007</b>, tras 885 programas, <b>Gilbert</b>, de Tarragona, se llevó los <b>600.000 €</b>.'),
('La primera etapa terminó en 2008. En 2011 volvió en Cuatro, y en julio de 2023 regresó a Telecinco, doce años después.','La primera etapa duró hasta <b>2008</b>. Volvió en <b>Cuatro</b> en <b>2011</b> y regresó a <b>Telecinco</b> el <b>9 de julio de 2023</b>.'),
('En enero de 2026 empezó una nueva etapa en Telecinco, presentada por Juanra Bonet.','El <b>12 de enero de 2026</b> empezó una nueva etapa en Telecinco con <b>Juanra Bonet</b>.'),
('Y este juego está basado en la edición en DVD de Allá tú, con 20 cajas, el banquero al teléfono y modo de uno y de dos jugadores. ¡Que comience el juego!','Este juego copia la <b>edición en DVD</b> de ¡Allá tú!: <b>20 cajas</b>, el banquero al teléfono y modo de <b>1 y 2 jugadores</b>.')]
for i,(v,h) in enumerate(HIST): L[f'hist_{i}']=v
for o in ofertas(): L[f'of_{o}']=num(o)+' euros.'
if __name__=='__main__':
  vo=[{'id':k,'text':v} for k,v in L.items()]
  json.dump(vo,open('/workspace/allatu_10/tools/voces.json','w'),ensure_ascii=False,indent=0)
  T={k:v for k,v in L.items() if not k.startswith('of_')}
  open('/workspace/allatu_10/www/js/textos.js','w').write('window.TX='+json.dumps(T,ensure_ascii=False)+';\nwindow.HIST='+json.dumps([{'id':f'hist_{i}','html':h} for i,(v,h) in enumerate(HIST)],ensure_ascii=False)+';\nwindow.OFERTAS='+json.dumps(ofertas())+';\nwindow.COMO='+str(len(COMO))+';window.NBAN='+str(len(LL))+';\n')
  print(len(vo), num(13200), num(3050), num(21000), num(241000), num(1500), num(100), num(150))
