/* ¿Dónde están las llaves? — original room search, v0.70 */
const KEY_ROOMS69=[
 {name:'Sala',file:'sala',spots:[['Cojines',.23,.48,.30,.69],['Mesa de centro',.40,.63,.54,.75],['Regalos',.59,.53,.60,.67],['Vitrina',.76,.49,.73,.68],['Mesita',.10,.60,.19,.72],['Sillón',.45,.45,.52,.62],['Cortinas',.32,.30,.34,.66],['Árbol',.60,.31,.64,.65]]},
 {name:'Cocina',file:'cocina',spots:[['Nevera',.14,.44,.22,.73],['Gavetas',.28,.53,.35,.70],['Fregadero',.37,.39,.39,.63],['Ollas',.54,.32,.52,.60],['Horno',.63,.48,.61,.67],['Hallacas',.73,.41,.72,.69],['Alacena',.64,.20,.64,.64],['Maceta',.09,.61,.20,.74]]},
 {name:'Cuarto',file:'cuarto',spots:[['Almohadas',.25,.48,.30,.69],['Manta',.38,.58,.43,.75],['Baúl',.44,.70,.53,.79],['Armario',.55,.32,.59,.63],['Cómoda',.71,.48,.71,.67],['Mesita',.14,.60,.20,.73],['Cortinas',.37,.30,.42,.66],['Chancletas',.20,.72,.25,.78]]},
 {name:'Patio',file:'patio',spots:[['Banco',.34,.46,.39,.66],['Canasta',.53,.28,.54,.58],['Gabinete',.56,.39,.57,.60],['Maceta izquierda',.15,.69,.24,.75],['Maceta derecha',.85,.57,.78,.70],['Regadera',.80,.69,.74,.77],['Mesa',.49,.73,.58,.80],['Silla',.61,.62,.65,.76]]}
];
const KEY_DURATION69=180000, KEY_LEVEL70=60000, KEY_REVEAL72=1800;
// Keep the original shared deadline and derive each earlier level start from the committed find.
function keyLevelStart72(r,l){let start=r.startAt;for(let i=0;i<l;i++){let f=keyFound70(r,i);start=Math.min(start+KEY_LEVEL70,f?Math.max(start,f.at)+KEY_REVEAL72:Infinity)}return start}
function keyLevelEnd72(r,l){let start=keyLevelStart72(r,l),f=keyFound70(r,l);return Math.min(start+KEY_LEVEL70,f?Math.max(start,f.at)+KEY_REVEAL72:Infinity)}
function keyLevel70(r,t){for(let l=0;l<2;l++)if(t<keyLevelEnd72(r,l))return l;return 2}
function keyOver72(r,t){return t>=keyLevelEnd72(r,2)}
function keySeconds72(r,l,t){return keyFound70(r,l)?0:Math.max(0,Math.min(60,Math.ceil((keyLevelEnd72(r,l)-t)/1000)))}
function keyTarget70(r,l){return (r.seed%32+11*l)%32}
function keySanto70(r,t){let d=t-r.startAt;return keyLevel70(r,t)===0&&!keyFound70(r,0)&&d>=5000&&d<50000&&!r.clueBy}
function keyFound70(r,l){return r.found?.['l'+l]}
function keyWeapon70(r,t,room){let l=keyLevel70(r,t);if(l===0||keyFound70(r,l)||keyOver72(r,t))return null;return {id:'l'+l+'r'+room,type:l===1?'pan':'bomb',x:.49,y:.82}}
function keyWinner70(r){let rows=Object.entries(r.people).filter(([,p])=>p.lives&&p.keys>0);rows.sort((a,b)=>b[1].keys-a[1].keys||b[1].lives-a[1].lives||a[1].keyTime-b[1].keyTime||a[0].localeCompare(b[0]));return rows[0]?.[0]||''}
function keySeen70(p,l,room,i){return !!p.seen?.[l+'_'+room+'_'+i]}
function keyAttackTarget70(r,id,t){let p=r.people[id],q=keyPos69(p,t);return Object.entries(r.people).filter(([k,v])=>k!==id&&v.lives&&v.room===p.room&&t>=v.safeUntil).map(([k,v])=>({id:k,d:Math.hypot((keyPos69(v,t).x-q.x)*1.65,keyPos69(v,t).y-q.y)})).filter(v=>v.d<.50).sort((a,b)=>a.d-b.d||a.id.localeCompare(b.id))[0]?.id}

let keyGame69=null;
function keyClamp69(x,y){y=Math.max(.56,Math.min(.88,y));let edge=.13+Math.max(0,y-.70)*1.5;return {x:Math.max(edge,Math.min(1-edge,x)),y}}
function keyPos69(p,t){let f=Math.max(0,Math.min(1,(t-p.start)/Math.max(1,p.end-p.start)));return {x:p.fx+(p.x-p.fx)*f,y:p.fy+(p.y-p.fy)*f}}
function keySanta69(r,t){let level=keyLevel70(r,t);if(level===0||keyFound70(r,level)||keyOver72(r,t))return null;let k=level-1,d=t-keyLevelStart72(r,level),begin=k?18000:15000,duration=k?7000:9500,f=(d-begin)/duration;if(f<0||f>1)return null;return {k,room:(r.seed+k)%4,x:k%2?.83-.66*f:.17+.66*f,y:.68+.035*Math.sin(f*Math.PI*2),phrase:k%2?'¡Por eso no las suelto!':'¡Mis llaves!'}}
function keyHit69(r,p,t){let s=keySanta69(r,t),q=keyPos69(p,t);return !!(s&&p.room===s.room&&p.hit!==s.k&&t>=p.safeUntil&&Math.hypot((q.x-s.x)*1.65,q.y-s.y)<.075)}
function keyNew69(roster,id,t,seed){let people={};roster.forEach((p,i)=>{let q=keyClamp69(.25+i%8*.065,.70+Math.floor(i/8)*.04);people[p.id]={uid:p.uid,slot:p.slot,name:p.name,char:p.char,room:0,lives:5,fx:q.x,fy:q.y,x:q.x,y:q.y,start:t,end:t,hit:-1,hints:0,last:0,seen:{},keys:0,keyTime:0,weapon:'',weaponLevel:-1,safeUntil:0}});return {id,host:roster[0].uid,phase:'playing',startAt:t+4000,deadline:t+4000+KEY_DURATION69,seed,target:seed%32,people,seq:0,winner:'',at:t,clueBy:'',found:{},picked:{}}}
function keyReduce69(old,actor,action,t){
 if(!old||old.phase!=='playing'||old.id!==action.rid)return;
 let r=JSON.parse(JSON.stringify(old)),p=r.people[actor];if(!p||p.uid!==action.uid)return;
 const finish=()=>{r.by=actor;r.phase='done';r.winner=keyWinner70(r);r.at=t;r.seq++;return r};
 if(keyOver72(r,t)||Object.values(r.people).every(q=>q.lives===0))return finish();
 if(t<r.startAt)return;
 if(action.kind==='timeout')return;
 if(!p.lives)return;
 let level=keyLevel70(r,t);if(action.level!==level||keyFound70(r,level))return;
 if(action.kind==='hit'){if(!keyHit69(r,p,t))return;let s=keySanta69(r,t);p.hit=s.k;p.lives--;p.safeUntil=t+1500;if(Object.values(r.people).every(q=>q.lives===0))return finish()}
 else if(action.kind==='move'){if(t-p.last<450)return;let q=keyPos69(p,t),z=keyClamp69(action.x,action.y);if(!Number.isFinite(z.x)||!Number.isFinite(z.y))return;p.fx=q.x;p.fy=q.y;p.x=z.x;p.y=z.y;p.start=t;p.end=t+Math.max(200,Math.min(1800,Math.round(Math.hypot((z.x-q.x)*1.65,z.y-q.y)*2200)));p.last=t}
 else if(action.kind==='room'){if(!Number.isInteger(action.room)||action.room<0||action.room>3||p.room===action.room||t-p.last<600)return;let q=keyClamp69(.73,.73);Object.assign(p,{room:action.room,x:q.x,y:q.y,fx:q.x,fy:q.y,start:t,end:t,last:t})}
 else if(action.kind==='search'){let i=action.spot,spot=KEY_ROOMS69[p.room].spots[i];if(!spot||keyFound70(r,level)||keySeen70(p,level,p.room,i)||t<p.end-80||t-p.last<500)return;let q=keyPos69(p,t);if(Math.hypot((q.x-spot[3])*1.65,q.y-spot[4])>.11)return;p.seen||={};p.seen[level+'_'+p.room+'_'+i]=true;p.last=t;if(keyTarget70(r,level)===p.room*8+i){r.found||={};r.found['l'+level]={id:actor,at:t};p.keys++;p.keyTime+=t-keyLevelStart72(r,level);}}
 else if(action.kind==='hint'){if(!keySanto70(r,t)||p.room!==0||t<p.end-80||Math.hypot((p.x-.79)*1.65,p.y-.77)>.11)return;r.clueBy=actor;p.hints=1;p.last=t}
 else if(action.kind==='pickup'){let w=keyWeapon70(r,t,p.room),q=keyPos69(p,t);if(!w||r.picked?.[w.id]||p.weaponLevel===level&&p.weapon||t<p.end-80||Math.hypot((q.x-w.x)*1.65,q.y-w.y)>.11)return;r.picked||={};r.picked[w.id]=actor;p.weapon=w.type;p.weaponLevel=level;p.last=t}
 else if(action.kind==='attack'){if(p.weaponLevel!==level||!p.weapon||t-p.last<500)return;let target=keyAttackTarget70(r,actor,t);if(!target)return;let v=r.people[target],q=keyPos69(v,t);for(let [id,o] of Object.entries(r.people)){if(id===actor||!o.lives||o.room!==p.room||t<o.safeUntil)continue;let z=keyPos69(o,t);if(id!==target&&(p.weapon!=='bomb'||Math.hypot((z.x-q.x)*1.65,z.y-q.y)>.20))continue;o.lives--;o.safeUntil=t+1500}r.effect={id:actor,target,weapon:p.weapon,room:p.room,x:q.x,y:q.y,at:t};p.weapon='';p.last=t;if(Object.values(r.people).every(q=>q.lives===0))return finish()}
 else if(action.kind==='leave'){p.lives=0;if(Object.values(r.people).every(q=>q.lives===0))return finish()}
 else return;
 r.by=actor;r.seq++;r.at=t;return r;
}
function keyRoster69(){let source=keyGame69?.watch?Object.entries(keyGame69.presence||{}).map(([uid,p])=>({...p,uid})):liveRows;return source.filter(r=>roundNow31()-(r.updatedAt||0)<18000).flatMap(r=>Object.entries(r.players||{}).filter(([,p])=>p.game==='keys69').map(([slot,p])=>({id:r.uid+'_'+slot,uid:r.uid,slot:+slot,name:p.name,char:p.char}))).sort((a,b)=>a.id.localeCompare(b.id)).slice(0,32)}
function keyStop69(){let n=keyGame69;keyGame69=null;if(!n)return;for(let f of n.stops)f();cancelAnimationFrame(n.raf);clearInterval(n.timer);n.pending.clear();if(window.speechSynthesis)window.speechSynthesis.cancel()}
function keyOpen69(watch=false){keyStop69();show('keys69');let n={watch:watch||spectator51,uid:liveApi?.uid,stops:[],round:null,loaded:false,connected:false,busy:false,pending:new Map(),actors:new Map(),maps:[],status:'',lastPhrase:-1,renderKey:'',award:'',padDown:{}};
 keyGame69=n;$('keyWin69').replaceChildren();$('keyWin69').hidden=true;$('keyBoard69').replaceChildren();$('keyNotice69').textContent='';$('keyInstructions69').textContent=n.watch?'':playMode18==='tv'?'Joystick: caminar · A: investigar/recoger · B: habitación · X: atacar':'Toca objetos para buscar · Recoge armas y toca Atacar.';
 if(!liveRoom||!liveReady){n.status='Conéctate a la sala familiar para jugar.';keyPaint69();return}
 let {D,db}=liveApi;n.ref=roomPath31('keys70');if(n.watch)n.stops.push(D.onValue(roomPath31('presence'),s=>{if(keyGame69===n){n.presence=s.val();keyPaint69()}}));n.stops.push(D.onValue(D.ref(db,'.info/connected'),s=>{if(keyGame69===n){n.connected=!!s.val();keyPaint69()}}));n.stops.push(D.onValue(n.ref,s=>{if(keyGame69!==n)return;let prev=n.round;n.round=roundValue75(s.val());n.loaded=true;n.status='';if(prev?.id!==n.round?.id){n.pending.clear();n.renderKey='';n.lastPhrase=-1;n.level=-1;n.controlsKey='';$('keyNotice69').textContent=''}keyPaint69()},e=>{if(keyGame69===n){n.status='No se pudo leer la partida. Publica las reglas de Firebase de esta versión.';keyPaint69()}}));n.timer=setInterval(()=>keyTick69(n),150);n.raf=requestAnimationFrame(t=>keyFrame69(n,t));keyPaint69()
}
function keyLeave69(){let n=keyGame69;if(n&&!n.watch&&n.round?.phase==='playing'&&keyOwn69(n).some(([,p])=>p.lives)&&!confirm('¿Salir de la búsqueda? Puedes volver a esta partida.'))return;show('menu')}
function keyOwn69(n){return Object.entries(n.round?.people||{}).filter(([,p])=>!n.watch&&p.uid===n.uid&&players[p.slot]?.char===p.char)}
function keyActive69(r){return r?.phase==='playing'&&roundNow31()<r.deadline}
// v0.78: confirm own presence before starting; handle reset marker and preserve active rounds.
async function keyStart69(){
 const n=keyGame69,api=liveApi,room=liveRoom;
 if(!n||n.watch||n.busy||!n.connected||!n.loaded||!liveReady||!room||!api||keyActive69(n.round))return;
 if(!keyRoster69().some(p=>p.uid===n.uid))return;
 n.busy=true;n.status='Preparando la partida…';keyPaint69();
 try{
  // Wait for the presence write acknowledgement, not just the cached online list.
  await api.D.set(room.ref,{players:players.map((p,i)=>currentPresence10(p,i,'keys69')),updatedAt:api.D.serverTimestamp()});
  if(keyGame69!==n||liveRoom!==room||!n.connected)return;
  const roster=keyRoster69();
  if(!roster.some(p=>p.uid===n.uid)){n.status='Tu personaje todavía no está listo. Intenta de nuevo.';return}
  // Load the actual reset marker or previous round before the transaction.
  const snapshot=await api.D.get(n.ref);
  if(keyGame69!==n||liveRoom!==room)return;
  const previous=snapshot.val();
  if(keyActive69(previous)){n.status='';return}
  const t=Math.round(roundNow31()),id=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join(''),seed=crypto.getRandomValues(new Uint32Array(1))[0],next=keyNew69(roster,id,t,seed);
  next.host=n.uid;
  const result=await api.D.runTransaction(n.ref,r=>{
   if(r?.phase==='playing'&&r.deadline>roundNow31())return;
   // Do not replace a different round that started while reading the server.
   if(r?.id&&r.id!==previous?.id)return;
   if(r?.reset75&&previous?.reset75!==r.reset75)return;
   return next;
  },{applyLocally:false});
  if(keyGame69===n)n.status=result.committed?'':keyActive69(result.snapshot?.val())?'':'La partida cambió. Intenta empezar nuevamente.';
 }catch(e){
  console.warn('Llaves: inicio de partida',e?.code||e?.message||e);
  if(keyGame69===n)n.status=/permission.denied/i.test(String(e?.code||e?.message||''))?'Firebase rechazó el inicio (PERMISSION_DENIED). Comprueba las reglas de las llaves.':'No se pudo iniciar. ' + (n.connected?'Vuelve a intentarlo.':'Reconecta el dispositivo.');
 }finally{n.busy=false;if(keyGame69===n)keyPaint69()}
}
async function keyAct69(id,kind,extra={}){let n=keyGame69,r=n?.round;if(!n||n.watch||!n.connected||!r||n.actors.has(id))return false;let action={kind,rid:r.id,uid:n.uid,level:keyLevel70(r,roundNow31()),...extra};n.actors.set(id,kind);try{let result=await liveApi.D.runTransaction(n.ref,old=>keyReduce69(old,id,action,roundNow31()),{applyLocally:kind==='move'});return result.committed}catch(e){if(keyGame69===n){n.status='Reconectando… Intenta de nuevo.';keyPaint69()}return false}finally{n.actors.delete(id)}}
function keyChoose69(id,kind,i){let n=keyGame69,r=n?.round,p=r?.people?.[id];if(!p||!p.lives||!n.connected)return;let t=roundNow31(),level=keyLevel70(r,t);if(keyFound70(r,level))return;if(kind==='room'){n.pending.delete(id);keyAct69(id,'room',{room:i});return}if(kind==='attack'){n.pending.delete(id);keyAct69(id,'attack').then(ok=>{if(!ok&&keyGame69===n)keyNotice69('Acércate a un rival para atacar.');});return}
 let w=keyWeapon70(r,t,p.room),spot=kind==='hint'?['Santo',0,0,.79,.77]:kind==='pickup'&&w?['Arma',0,0,w.x,w.y]:KEY_ROOMS69[p.room].spots[i];if(!spot)return;if(kind==='hint'&&!keySanto70(r,t))return;if(kind==='pickup'&&(!w||r.picked?.[w.id]))return;if(kind==='search'&&(keyFound70(r,level)||keySeen70(p,level,p.room,i))){keyNotice69(keyFound70(r,level)?'¡Llave encontrada! Espera el siguiente nivel.':'Ya revisaste '+spot[0]+'.');return}let z=keyClamp69(spot[3],spot[4]);n.pending.set(id,{kind,spot:i,room:p.room,x:z.x,y:z.y,level,until:t+7000});keyAct69(id,'move',{x:z.x,y:z.y})}
function keyNotice69(s){$('keyNotice69').textContent=s;let n=keyGame69;if(n)n.noticeUntil=Date.now()+4200}
function keySay69(s){if(!soundOn||!window.speechSynthesis)return;try{let u=new SpeechSynthesisUtterance(s);u.lang='es-VE';u.rate=1.04;speechSynthesis.speak(u)}catch(e){}}
function keyTick69(n){if(keyGame69!==n)return;let r=n.round,t=roundNow31();if(n.noticeUntil&&Date.now()>n.noticeUntil){$('keyNotice69').textContent='';n.noticeUntil=0}if(!r||r.phase!=='playing'){keyPaint69();return}
 let own=keyOwn69(n),level=keyLevel70(r,t),found=keyFound70(r,level);if(found&&n.lastFind!==r.id+':'+level){n.lastFind=r.id+':'+level;keyNotice69('🔑 ¡'+r.people[found.id]?.name+' encontró la llave!');}if(t>=r.startAt&&n.level!==level){n.level=level;n.pending.clear();n.renderKey='';if(!found)keyNotice69('¡Nivel '+(level+1)+'! '+['Encuentra a Santo','¡Sartenes!','¡Bombas!'][level])}if(keyOver72(r,t)){if(own.length)keyAct69(own[0][0],'timeout');keyPaint69();return}
 for(let [id,p] of own){if(!p.lives){n.pending.delete(id);continue}if(keyHit69(r,p,t)&&!n.actors.has(id)){keyAct69(id,'hit').then(ok=>{if(ok&&keyGame69===n){beep('hit');keyNotice69(p.name+' · ¡Santa te quitó una vida!')}});continue}
 let a=n.pending.get(id);if(!a)continue;if(a.room!==p.room||a.until<t||a.level!==level||a.kind==='hint'&&!keySanto70(r,t)||a.kind==='pickup'&&r.picked?.[keyWeapon70(r,t,p.room)?.id]||a.kind==='search'&&keyFound70(r,level)){n.pending.delete(id);continue}if(n.actors.has(id)||t<p.end||t-p.last<500)continue;if(Math.hypot((p.x-a.x)*1.65,p.y-a.y)>.07){keyAct69(id,'move',{x:a.x,y:a.y});continue}keyAct69(id,a.kind,{spot:a.spot}).then(ok=>{if(!ok||keyGame69!==n)return;if(n.pending.get(id)===a)n.pending.delete(id);beep('pick');if(a.kind==='hint'){let target=keyTarget70(r,0),room=KEY_ROOMS69[Math.floor(target/8)];keyNotice69(p.name+': Santo dice en secreto: «Revisa '+(room.name==='Patio'||room.name==='Cuarto'?'el ':'la ')+room.name.toLowerCase()+'».')}else if(a.kind==='pickup')keyNotice69('¡Arma recogida! Acércate a un rival.');else if(keyTarget70(r,level)!==p.room*8+a.spot)keyNotice69(p.name+' · ¡Aquí no están!')})}
 if(r.effect&&n.lastEffect!==r.effect.at){n.lastEffect=r.effect.at;if(t-r.effect.at<1800&&own.some(([,p])=>p.room===r.effect.room)){beep('hit');if(own.some(([,p])=>p.safeUntil===r.effect.at+1500))keyNotice69('¡Te quitaron una vida!')}}
 let santa=keySanta69(r,t);if(santa&&santa.k!==n.lastPhrase&&(n.watch||own.some(([,p])=>p.room===santa.room))){n.lastPhrase=santa.k;keySay69(santa.phrase)}
 keyPaint69()
}
function keyEl69(tag,cls,txt){let e=document.createElement(tag);e.className=cls||'';if(txt)e.textContent=txt;return e}
function keyMap69(n,room,active){let info=KEY_ROOMS69[room],wrap=keyEl69('div','keyMap69'),stage=keyEl69('div','keyStage69');stage.style.backgroundImage='url(llaves-'+info.file+'.webp)';wrap.append(keyEl69('strong','keyRoom69',info.name),stage);let map={room,stage,nodes:new Map(),active,wrap};n.maps.push(map);
 let mine=keyOwn69(n).filter(([,p])=>p.room===room&&p.lives);let id=mine[0]?.[0];if(active&&id&&!n.watch&&playMode18!=='tv'){
  info.spots.forEach((s,i)=>{let b=keyEl69('button','keySpot69','⌕');b.type='button';b.style.left=s[1]*100+'%';b.style.top=s[2]*100+'%';b.title=s[0];b.setAttribute('aria-label','Revisar '+s[0]);b.dataset.spot=i;b.onclick=()=>keyChoose69(id,'search',i);stage.append(b)});
  stage.addEventListener('pointerup',e=>{if(e.target.closest('button'))return;let b=stage.getBoundingClientRect();n.pending.delete(id);keyAct69(id,'move',{x:(e.clientX-b.left)/b.width,y:(e.clientY-b.top)/b.height})});
 }
 if(room===0){let s=keyEl69(active&&id&&playMode18!=='tv'?'button':'div','keyNPC69 keySanto69');let im=keyEl69('img');im.src=portraits[25];im.alt='Santo';s.append(im,keyEl69('span','','Santo · pista'));map.santo=s;s.style.left='79%';s.style.top='77%';if(s.tagName==='BUTTON')s.onclick=()=>keyChoose69(id,'hint');stage.append(s)}
 let w=keyEl69(active&&id&&playMode18!=='tv'?'button':'div','keyWeapon70');w.style.left='49%';w.style.top='82%';w.hidden=true;if(w.tagName==='BUTTON')w.onclick=()=>keyChoose69(id,'pickup');stage.append(w);map.weapon=w;let effect=keyEl69('div','keyEffect70');effect.hidden=true;stage.append(effect);map.effect=effect;let santa=keyEl69('div','keyNPC69 keySanta69'),im=keyEl69('img');im.src=portraits[26];im.alt='Santa';santa.append(im,keyEl69('span','keyPhrase69'));santa.hidden=true;stage.append(santa);map.santa=santa;return wrap
}
function keyPaint69(){let n=keyGame69;if(!n)return;let r=n.round,own=keyOwn69(n),lobby=keyRoster69(),active=keyActive69(r),done=r?.phase==='done';let playing=r?.phase==='playing',t=roundNow31(),level=playing?keyLevel70(r,t):0,found=playing?keyFound70(r,level):null;$('keyStatus69').textContent=n.status||(!n.connected?'Conectando…':playing?'Nivel '+(level+1)+'/3 · '+keySeconds72(r,level,t)+' s · '+Object.values(r.people).filter(p=>p.lives).length+' buscando':done?'Partida terminada':lobby.length+' listos');$('keyStart69').hidden=n.watch||active;$('keyStart69').disabled=!n.loaded||!n.connected||n.busy||!lobby.some(p=>p.uid===n.uid);$('keyStart69').textContent=done?'Revancha':'¡Empezar para todos!';$('keyLobby69').hidden=!!playing||done;$('keyLobby69').textContent=n.watch?'Espera a tu familia':lobby.length+' preparados · Espera a tu familia';
 let viewAll=n.watch||!own.some(([,p])=>p.lives)||playMode18==='tv'&&own.length>1;
 let rooms=playing?(viewAll?[0,1,2,3]:[own.find(([,p])=>p.lives)[1].room]):[];
 let k=JSON.stringify([r?.id,playing,level,rooms,viewAll,own.map(([id,p])=>[id,p.room,p.lives>0])]);if(n.renderKey!==k){n.renderKey=k;n.maps=[];$('keyBoard69').replaceChildren(...rooms.map(room=>keyMap69(n,room,!viewAll)));$('keyBoard69').classList.toggle('keyAll69',viewAll);$('keyRooms69').replaceChildren();if(playing&&!viewAll&&own.length){let [id,p]=own[0];KEY_ROOMS69.forEach((room,i)=>{let b=keyEl69('button','secondary',room.name);b.disabled=i===p.room;b.onclick=()=>keyChoose69(id,'room',i);$('keyRooms69').append(b)})}}
 $('keyRooms69').hidden=!playing||viewAll;$('keyBoard69').hidden=!playing;
 let hud=playing?Object.entries(r.people):[];let hk=JSON.stringify(hud.map(([id,p])=>[id,p.lives,p.room,p.keys,p.weapon,p.weaponLevel]));if(n.hudKey!==hk){n.hudKey=hk;$('keyHud69').replaceChildren(...hud.map(([id,p])=>keyEl69('span','keyChip69'+(p.uid===n.uid&&!n.watch?' own':''),p.name+' · '+(p.lives?'♥'.repeat(p.lives)+'♡'.repeat(5-p.lives):'Eliminado')+' · 🔑 '+p.keys+(p.weaponLevel===level&&p.weapon?' · '+(p.weapon==='pan'?'🍳':'💣'):'')+(viewAll?' · '+KEY_ROOMS69[p.room].name:''))))}
 let controls=$('keyControls70');if(!controls){controls=keyEl69('div','keyControls70');controls.id='keyControls70';$('keyBoard69').after(controls)}
 let mine=own.find(([,p])=>p.lives),canAttack=playing&&!found&&mine&&mine[1].weaponLevel===level&&mine[1].weapon&&playMode18!=='tv';
 let ck=JSON.stringify([r?.id,level,found?.id,canAttack?mine[0]:'',canAttack?mine[1].weapon:'',n.watch?null:r?.clueBy&&own.some(([id])=>id===r.clueBy&&level===0)]);
 if(n.controlsKey!==ck){n.controlsKey=ck;controls.replaceChildren();if(found)controls.append(keyEl69('strong','keyFound70','🔑 '+r.people[found.id]?.name+' encontró la llave del nivel'));if(canAttack){let b=keyEl69('button','keyAttack70',(mine[1].weapon==='pan'?'🍳':'💣')+' Atacar');b.onclick=()=>keyChoose69(mine[0],'attack');controls.append(b)}if(playing&&level===0&&!n.watch&&own.some(([id])=>id===r.clueBy)){let i=keyTarget70(r,0),room=KEY_ROOMS69[Math.floor(i/8)];controls.append(keyEl69('span','keyPrivate70','🤫 Santo: Revisa '+(room.name==='Patio'||room.name==='Cuarto'?'el ':'la ')+room.name.toLowerCase()))}}
 controls.hidden=!playing||!controls.childElementCount;
 for(let m of n.maps){let p=own.find(([,p])=>p.room===m.room)?.[1];m.stage.querySelectorAll('[data-spot]').forEach(b=>{let checked=!!p&&keySeen70(p,level,m.room,b.dataset.spot);b.classList.toggle('checked',checked);b.disabled=checked||!!found});if(m.santo)m.santo.hidden=!keySanto70(r,t);let w=keyWeapon70(r,t,m.room);m.weapon.hidden=!w||!!r.picked?.[w.id];if(w&&!m.weapon.hidden)m.weapon.textContent=w.type==='pan'?'🍳':'💣'}
 $('keyWin69').hidden=!done;if(done&&n.award!==r.id){n.award=r.id;let rows=Object.entries(r.people).map(([id,p])=>({...p,score:id===r.winner?1000:0}));$('keyWin69').replaceChildren();winnerCard41($('keyWin69'),rows,{winners:rows.filter(p=>p.score===1000)});if(r.winner){let img=keyEl69('img','keyPrize69');img.src='llaves-llave.jpg';img.alt='Las llaves de Santa';$('keyWin69').append(img);let p=r.people[r.winner];if(!n.watch&&p.uid===n.uid&&players[p.slot]?.char===p.char){putRecord('runner',p.name,p.char,1000,1000);beep('win')}}}
}
function keyFrame69(n,t){if(keyGame69!==n)return;let r=n.round,now=roundNow31();if(r?.phase==='playing'){let santa=keySanta69(r,now);for(let m of n.maps){let people=Object.entries(r.people).filter(([,p])=>p.room===m.room&&p.lives);let present=new Set(people.map(([id])=>id));for(let [id,node] of m.nodes)if(!present.has(id)){node.remove();m.nodes.delete(id)}for(let [id,p] of people){let node=m.nodes.get(id);if(!node){node=keyEl69('div','keyAvatar69'+(p.uid===n.uid&&!n.watch?' own':''));let im=keyEl69('img');im.src=portraits[names.indexOf(p.char)]||portraits[0];im.alt='';node.append(im,keyEl69('span','',p.name));m.stage.append(node);m.nodes.set(id,node)}let q=keyPos69(p,now);node.style.left=q.x*100+'%';node.style.top=q.y*100+'%';node.style.zIndex=String(10+Math.round(q.y*100))}
 let e=r.effect;m.effect.hidden=!e||e.room!==m.room||now-e.at>1100||now<e.at;if(!m.effect.hidden){m.effect.style.left=e.x*100+'%';m.effect.style.top=e.y*100+'%';m.effect.textContent=e.weapon==='bomb'?'💥':'🍳'}
 m.santa.hidden=!santa||santa.room!==m.room;if(!m.santa.hidden){m.santa.style.left=santa.x*100+'%';m.santa.style.top=santa.y*100+'%';m.santa.lastElementChild.textContent=santa.phrase;m.santa.style.zIndex='120'}}
 $('keyCountdown69').hidden=now>=r.startAt;$('keyCountdown69').textContent=Math.max(1,Math.ceil((r.startAt-now)/1000));
 }else $('keyCountdown69').hidden=true;n.raf=requestAnimationFrame(x=>keyFrame69(n,x))}
function keyPad69(gs){let n=keyGame69,r=n?.round;if(!n||n.watch||!keyActive69(r)||roundNow31()<r.startAt)return false;let own=keyOwn69(n);for(let [id,p] of own){let g=gs[p.slot];if(!g||!p.lives)continue;let v=hallPadVector44(g),old=n.padDown[g.index]||[],a=!!g.buttons[0]?.pressed,b=!!g.buttons[1]?.pressed,x=!!g.buttons[2]?.pressed;n.padDown[g.index]=[a,b,x];if(x&&!old[2]){keyChoose69(id,'attack');continue}if(b&&!old[1]){keyChoose69(id,'room',(p.room+1)%4);continue}if(a&&!old[0]){let q=keyPos69(p,roundNow31()),spots=KEY_ROOMS69[p.room].spots.map((s,i)=>({i,d:Math.hypot((s[3]-q.x)*1.65,s[4]-q.y)})).filter(s=>!keyFound70(r,keyLevel70(r,roundNow31()))&&!keySeen70(p,keyLevel70(r,roundNow31()),p.room,s.i)).sort((a,b)=>a.d-b.d);let w=keyWeapon70(r,roundNow31(),p.room);if(p.room===0&&keySanto70(r,roundNow31())&&Math.hypot((q.x-.79)*1.65,q.y-.77)<.12)keyChoose69(id,'hint');else if(w&&!r.picked?.[w.id]&&Math.hypot((q.x-w.x)*1.65,q.y-w.y)<.15)keyChoose69(id,'pickup');else if(spots.length)keyChoose69(id,'search',spots[0].i);continue}if((v.x||v.y)&&roundNow31()-p.last>500&&!n.actors.has(id)){let q=keyPos69(p,roundNow31());n.pending.delete(id);keyAct69(id,'move',{x:q.x+v.x*.09,y:q.y+v.y*.07})}}return true}
window.addEventListener('keydown',e=>{if(screen10()!=='keys69'||!keyGame69||keyGame69.watch||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','x','X'].includes(e.key))return;let [id,p]=keyOwn69(keyGame69)[0]||[];if(!p?.lives)return;e.preventDefault();if(e.key.toLowerCase()==='x'){keyChoose69(id,'attack');return}let q=keyPos69(p,roundNow31());keyGame69.pending.delete(id);keyAct69(id,'move',{x:q.x+(e.key==='ArrowRight'?.09:e.key==='ArrowLeft'?-.09:0),y:q.y+(e.key==='ArrowDown'?.06:e.key==='ArrowUp'?-.06:0)})});

/* v0.76 — portadas y salas de espera unificadas.
   Se reutilizan las salas, los listeners y los botones originales.
   No se escribe presencia ficticia ni se modifica el modelo de Firebase. */
(()=>{
 const starts={keys69:'keyStart69',trivia:'triHost',pernil:'pernilStart41',catch:'catchGo31',mystery:'mysteryStartShared',arena:'arenaStart34',domino:'dominoStart46',ludo:'ludoStart51',uno65:'unoStart65'};
 let view=null,timer=0;
 const css=document.createElement('style');
 css.textContent=`
 .welcome76{width:min(100%,760px);min-width:0;margin:10px auto 16px;padding:12px;box-sizing:border-box;background:#173954;border:2px solid #fff0ba;border-radius:20px;display:grid;gap:12px;color:#fff0ba;flex-shrink:0;align-self:center;grid-column:1/-1}
 .welcome76>img{display:block;width:100%;height:auto;max-height:42vh;object-fit:contain;border-radius:12px}
 .welcome76Counts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .welcome76Counts>span{display:flex;align-items:center;justify-content:center;min-height:44px;background:#102e43;border-radius:9px;padding:8px;line-height:1.2;font-family:Arial,sans-serif;font-weight:bold;font-size:clamp(13px,2.1vw,20px)}
 .welcome76People{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px;max-height:150px;overflow:auto}
 .welcome76Person{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;padding:5px;background:#214d6b;border-radius:8px;font:bold 13px Arial,sans-serif}
 .welcome76Person img{width:24px;height:48px;object-fit:contain;flex-shrink:0}
 .welcome76Person span{overflow-wrap:anywhere;min-width:0}
 .welcome76Controls{margin:0;font:clamp(13px,1.8vw,18px)/1.3 Arial,sans-serif}
 .welcome76Actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
 .welcome76Actions button{margin:0;min-height:44px}
 .welcome76Native{display:none!important}
 .welcome76Active#uno65 #unoPeople65{display:none!important}
 .welcome76Active#ludo #ludoBoard51,.welcome76Active#ludo #ludoPeople51{display:none!important}
 .welcome76Active#ludo #ludoLayout51{display:block!important}
 main>section.game32.welcome76Active{height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;display:flex!important;flex-direction:column!important;align-items:stretch}
 main>section.game32.welcome76Active.hidden{display:none!important}
 @media(max-width:600px){.welcome76{padding:9px;gap:8px}.welcome76>img{max-height:38vh}.welcome76People{max-height:116px}}
 `;
 document.head.append(css);
 const visible=(id)=>{let el=$(id);return !!el&&!el.hidden&&!el.closest('[hidden],.hidden')};
 function waiting(game){
  if(!liveReady||!liveRoom||spectator51||resetSpectator75(game))return false;
  switch(game){
   case 'keys69':return !!keyGame69&&!keyGame69.round;
   case 'trivia':return !triState;
   case 'pernil':return !!pernilNet41&&!pernilNet41.round&&!pg;
   case 'catch':return !!catchLobby31&&!catchRound&&visible('catchLobby31');
   case 'mystery':return !mystery11&&!mysteryShared11&&visible('mysteryPlay');
   case 'arena':return !!arenaLobby34&&!arena17&&visible('arenaSetup17');
   case 'domino':return !!domino46&&!domino46.round&&visible('dominoLobby46');
   case 'ludo':return !!ludo51&&!ludo51.round&&visible('ludoLobby51');
   case 'uno65':return !!uno65&&!uno65.round;
   default:return false;
  }
 }
 function roster(game,rows){
  const wanted=rows.flatMap(row=>(row.players||[]).flatMap((p,slot)=>p.game===game&&['esperando','listo'].includes(p.state)?[{...p,uid:row.uid,slot}]:[]));
  switch(game){
   case 'keys69':return keyRoster69().filter(p=>wanted.some(q=>q.uid===p.uid&&q.slot===p.slot));
   case 'arena':return roster34();
   case 'pernil':return pernilRosterRows41({roster:pernilRoster41()});
   case 'domino':return domRoster46().filter(p=>wanted.some(q=>q.uid===p.uid)).slice(0,4);
   case 'ludo':return ludoLobby51().filter(p=>wanted.some(q=>q.uid===p.uid&&q.slot===p.slot)).slice(0,6);
   case 'uno65':return unoRoster65().filter(p=>wanted.some(q=>q.uid===p.uid));
   default:return wanted;
  }
 }
 function close(){
  if(!view)return;
  view.native?.classList.remove('welcome76Native');view.section.classList.remove('welcome76Active');view.box.remove();view=null;
 }
 function make(game){
  close();let section=$(game),i=HALL_KEYS40.indexOf(game),box=document.createElement('div'),image=document.createElement('img'),counts=document.createElement('div'),online=document.createElement('span'),ready=document.createElement('span'),people=document.createElement('div'),controls=document.createElement('p'),actions=document.createElement('div'),button=document.createElement('button');
  box.className='welcome76';image.src=introArt71[i];image.alt=games[i][1];image.decoding='async';counts.className='welcome76Counts';counts.setAttribute('aria-live','polite');counts.append(online,ready);people.className='welcome76People';people.setAttribute('aria-label','Jugadores preparados');controls.className='welcome76Controls';controls.textContent=gameControls74(games[i][4],playMode18,PHONE_MODE14);controls.hidden=!controls.textContent;actions.className='welcome76Actions';button.textContent='¡Empezar para todos!';button.disabled=true;actions.append(button);
  if(game==='mystery'){let local=document.createElement('button');local.className='secondary';local.textContent='Jugar local';local.onclick=()=>{close();startMystery11()};actions.append(local)}
  box.append(image,counts,people,controls,actions);let header=section.querySelector(':scope > .header32,:scope > .keyHeader69,:scope > .gameHeader');if(header)header.after(box);else section.prepend(box);section.classList.add('welcome76Active');
  view={game,section,box,online,ready,people,button,native:null,sig:''};
  button.onclick=()=>{const original=$(starts[game]);if(screen10()===game&&waiting(game)&&original&&!original.disabled&&!original.hidden&&!button.disabled)original.click()};
 }
 function sync(){
  const game=screen10();
  if(!starts[game]||!waiting(game)){close();return}
  if(!view||view.game!==game)make(game);
  const v=view,now=roundNow31(),rows=freshRows75(liveRows,now),list=roster(game,rows),total=rows.reduce((n,r)=>n+(r.players||[]).length,0),own=list.some(p=>p.uid===liveApi?.uid);
  const on=total+(total===1?' conectado en línea':' conectados en línea'),rd=list.length===1?'1 listo para jugar este juego':list.length+' listos para jugar este juego';
  if(v.online.textContent!==on)v.online.textContent=on;
  const joined=rows.some(row=>row.uid===liveApi?.uid&&(row.players||[]).some(p=>p.game===game));
  const status=joined||list.length?rd:'Sincronizando jugadores…';
  if(v.ready.textContent!==status)v.ready.textContent=status;
  const sig=JSON.stringify(list.map(p=>[p.uid,p.slot,p.char,p.name]));
  if(sig!==v.sig){v.sig=sig;v.people.replaceChildren(...list.map(p=>{let e=document.createElement('div'),img=document.createElement('img'),name=document.createElement('span');e.className='welcome76Person';img.src=portraits[names.indexOf(p.char)]||portraits[0];img.alt='';name.textContent=p.name;e.append(img,name);return e}))}
  v.people.hidden=!list.length;
  const native=$(starts[game]);if(v.native!==native){v.native?.classList.remove('welcome76Native');v.native=native}
  if(native&&visible(starts[game])){native.classList.add('welcome76Native');v.button.hidden=false;v.button.textContent=native.textContent;v.button.disabled=native.disabled||!own}
  else {native?.classList.remove('welcome76Native');v.button.hidden=true}
 }
 // No nuevo listener de red: solo se pinta el estado ya recibido.
 function refresh(){
  sync();
  if(view&&!timer)timer=setInterval(()=>{sync();if(!view){clearInterval(timer);timer=0}},500);
  else if(!view&&timer){clearInterval(timer);timer=0}
 }
 const originalShow=show;show=function(id){originalShow(id);Promise.resolve().then(refresh)};
 const originalRows=updateLiveRows;updateLiveRows=function(){originalRows();refresh()};
 $('games').addEventListener('click',event=>{
  const tile=event.target.closest('.game-tile'),i=Array.from($('games').children).indexOf(tile);
  if(i<0||!liveReady||!liveRoom||spectator51)return;
  // Los espectadores y los modos no compatibles mantienen su acceso anterior.
  if((i===6&&(playMode18!=='phone'||players.length!==1))||(i===8&&(!['phone','computer'].includes(playMode18)||players.length!==1)))return;
  event.stopImmediatePropagation();hallDetailIndex40=i;
  switch(HALL_KEYS40[i]){
   case 'keys69':keyOpen69();break;
   case 'trivia':openTrivia();break;
   case 'pernil':startPernil();break;
   case 'catch':enterGame33(startCatch);break;
   case 'mystery':openMystery11();joinMystery11();break;
   case 'arena':openArena17();break;
   case 'domino':openDomino46();break;
   case 'ludo':openLudo51();break;
   case 'uno65':openUno65();break;
  }
  Promise.resolve().then(refresh);
 },true);
})();

/* v0.77 — portadas limpias y reconocimientos del podio familiar.
   Solo presentación; se usa la misma clasificación consolidada. */
(()=>{
 const css=document.createElement('style');
 css.textContent=`
 #hallDetail40{display:none!important}
 .welcome76Counts{grid-template-columns:minmax(0,1fr)}
 .welcome76Counts>span:nth-child(2){display:none!important}
 #records .podium11{gap:clamp(5px,1.4vw,16px);align-items:end;margin:20px auto 16px}
 #records .podiumPlace11.podiumSteps77{border:0;background:transparent;padding:0;min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:0;box-shadow:none}
 #records .podiumSteps77 .podiumPerson11{margin:0 0 5px;gap:3px;color:#fff4ce;min-width:0}
 #records .podiumSteps77 .podiumPerson11 img{height:clamp(88px,27vw,215px);max-width:100%;object-position:center bottom;filter:drop-shadow(0 3px 3px #08233b66)}
 #records .podiumSteps77.place1 .podiumPerson11 img{height:clamp(105px,32vw,255px)}
 #records .podiumSteps77 .podiumPerson11 strong{font-size:clamp(13px,3.8vw,25px);overflow-wrap:anywhere;line-height:1.12}
 #records .podiumSteps77 .podiumPerson11 span{font-size:clamp(11px,3vw,17px)}
 #records .podiumSteps77 .podiumStep77{display:flex;align-items:center;justify-content:center;flex-direction:column;margin:0;padding:5px;border:2px solid #fff0ba;border-radius:12px 12px 4px 4px;background:linear-gradient(145deg,#c03240,#821c2f);box-shadow:inset 0 5px #ffffff18,0 5px #102e43;min-height:clamp(56px,13vw,96px);color:#fff4ce}
 #records .podiumSteps77.place1 .podiumStep77{min-height:clamp(108px,25vw,174px);background:linear-gradient(145deg,#b7352d,#780f25);border-color:#ffdc69}
 #records .podiumSteps77.place2 .podiumStep77{min-height:clamp(82px,19vw,131px)}
 #records .podiumStep77 b{font-size:clamp(32px,8vw,72px);line-height:1;font-family:var(--party23),Arial,sans-serif}
 #records .podiumStep77 small{margin:3px 0;font:700 clamp(10px,2.4vw,15px)/1.2 Arial,sans-serif}
 #records .podiumSteps77 .podiumPerson11+ .podiumPerson11 img{height:clamp(65px,18vw,135px)}
 #records .awards77{max-width:950px;margin:22px auto 16px;color:#fff4ce;text-align:center}
 #records .awards77 h2{margin:0 0 12px;font-size:clamp(22px,5vw,36px)}
 #records .awardsGrid77{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 #records .award77{background:#173e60;border:2px solid #fff0ba;border-radius:16px;min-width:0;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:5px}
 #records .award77 h3{margin:0;font:700 clamp(13px,2.4vw,21px)/1.15 Arial,sans-serif;color:#fff0ba;overflow-wrap:anywhere}
 #records .award77Game{font:600 clamp(11px,1.9vw,15px)/1.15 Arial,sans-serif;color:#fff4cebb}
 #records .award77Winners{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;width:100%}
 #records .award77Person{display:flex;flex:1 1 75px;max-width:130px;min-width:0;align-items:center;flex-direction:column;gap:3px}
 #records .award77Person img{width:100%;height:clamp(78px,17vw,145px);object-fit:contain;object-position:bottom}
 #records .award77Person strong{font-size:clamp(13px,2.9vw,19px);overflow-wrap:anywhere}
 #records .award77Score{font:bold clamp(12px,2vw,17px) Arial,sans-serif;color:#ffdc69}
 #records .award77Empty{margin:10px 0;font-size:13px;color:#fff4cebb}
 #records .award77Note{margin:10px auto 0;font-size:13px;line-height:1.35;color:#fff4cecc}
 @media(max-width:680px){#records .awardsGrid77{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;
 document.head.append(css);
 const titles=[
  ['trivia','Trivia familiar','El que más sabe de la familia'],
  ['domino','Dominó navideño','El tiburón del Dominó'],
  ['ludo','Ludo Navideño','El mejor Ludero'],
  ['catch','Atrapa el aliño','El mejor aliñando'],
  ['pernil','Prepara el pernil','Maestro pernilero'],
  ['runner','¿Dónde están las llaves?','El mejor buscando'],
  ['mystery','¿Quién se llevó el Niño Jesús?','El mejor detective'],
  ['arena','Batalla navideña','El campeón de la batalla'],
  ['uno65','¡Me queda una!','El as de las cartas']
 ];
 function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
 function awards(target,rows){
  const section=el('section','awards77'),grid=el('div','awardsGrid77');
  section.setAttribute('aria-label','Reconocimientos por juego');
  section.append(el('h2','','🏅 Los mejores de cada juego'),grid);
  for(const [game,label,title] of titles){
   const card=el('article','award77'),max=Math.max(0,...rows.map(p=>Number(p.points?.[game])||0));
   card.append(el('span','award77Game',label),el('h3','',title));
   if(max>0){
    const people=el('div','award77Winners');
    for(const p of rows.filter(p=>p.points?.[game]===max)){
     const person=el('div','award77Person'),img=el('img');
     img.src=portraits[names.indexOf(p.char)]||portraits[0];img.alt='';img.loading='lazy';person.append(img,el('strong','',p.name));people.append(person);
    }
    card.append(people,el('span','award77Score',max.toLocaleString('es-ES')+' pts'+(people.childElementCount>1?' · empate':'')));
   }else card.append(el('p','award77Empty','Sin marca todavía'));
   grid.append(card);
  }
  section.append(el('p','award77Note','Mejor puntuación registrada de cada juego. Los empates comparten reconocimiento. Llaves conserva el registro histórico de la antigua carrera.'));
  target.append(section);
 }
 const original=renderPodium11;
 renderPodium11=function(target,entries,preSorted=false,opts={}){
  original(target,entries,preSorted,opts);
  if(target.id!=='recordsList')return;
  for(const pos of [1,2,3]){
   const block=target.querySelector('.podiumPlace11.place'+pos);if(!block)continue;
   const h=block.querySelector('h3');if(!h)continue;
   block.classList.add('podiumSteps77');
   h.className='podiumStep77';
   h.replaceChildren(el('b','',String(pos)),el('small','',['','1.er lugar','2.º lugar','3.er lugar'][pos]));
   block.append(h);
  }
  awards(target,entries);
 };
})();

// v0.78: keep board communications; omit the separate sound toggle.
(()=>{
 const mount=talkMount54;
 talkMount54=function(state){
  mount(state);
  if(['domino','ludo','uno65'].includes(state.game)){
   const bar=boardTalk54?.root?.querySelector('.talkBar54');
   for(const button of bar?.querySelectorAll('button')||[]){
    if(button.textContent==='🔊 Sonido'||button.textContent==='🔇 Silencio')button.remove();
   }
  }
 };
})();
