(() => {
'use strict';
const activities=[['Hello and Clothes Warm-up',3],['Story: The Party',4],['Help Mike Get Ready',5],['Try On a Costume',5],['Post the Hh Pictures',10],['Help and Goodbye',3]];
const hues={red:'#ca4b58',blue:'#427fc2',yellow:'#efa735',purple:'#8a67bd',green:'#419c72'};
const chant=[['red','hat'],['blue','T-shirt'],['purple','dress'],['yellow','shoes'],['green','trousers']];
const costume=['crown','trousers','shoes'];
const cues=['hat','shoes','trousers'];
const h=['hat','hand','house','horse'], others=['fish','cat','dog','egg','apple','ball','goat','sun'];
const all=[...h,...others];
const svg=(paths,w=80,height=64)=>'<svg viewBox="0 0 '+w+' '+height+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'+paths+'</svg>';
const btn=(action,text,cls='',disabled=false)=>'<button type="button" data-act="'+action+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+text+'</button>';
const group=(...items)=>'<div class="actions">'+items.join('')+'</div>';
const page=(prompt,body,note)=>'<p class="prompt">'+prompt+'</p>'+body+'<p class="teacher"><strong>Teacher:</strong> '+note+'</p>';
const mix=(a)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const storyMix=()=>{const b=mix([0,1,2]);return b.join('')==='012'?[1,2,0]:b;};
const el=id=>document.getElementById(id);
const postDeck=()=>mix([...h,...mix(others).slice(0,4)]);
const checkDeck=()=>mix([mix(h)[0],...mix(others).slice(0,2)]);
const defs={
 crown:'<path d="m14 23 13 10 13-20 13 20 13-10-6 30H20Z"/><g fill="#c94979" stroke="none"><circle cx="40" cy="43" r="4"/><circle cx="28" cy="43" r="2"/><circle cx="52" cy="43" r="2"/></g>',
 hat:'<path d="M21 38l4-19q14-9 30 0l4 19q-20 8-38 0Z"/><path d="M30 35c11 2 20 2 28-2l-2-6c-11 5-24 4-30 3l-1 5Z" fill="#f7e9c9" stroke="none"/><ellipse cx="40" cy="40" rx="33" ry="7"/>',
 'T-shirt':'<path d="m25 13 8-2q7 9 14 0l8 2 17 13-9 13-11-7v23H28V32l-11 7-9-13Z"/>',
 dress:'<path d="m28 12 8 3q4 6 8 0l8-3 8 12-9 4-2 8 16 18q-25 9-50 0l16-18-2-8-9-4Z"/><path d="M31 36h18" fill="none" stroke="#fff2d5" stroke-width="3"/>',
 trousers:'<path d="M23 10h34l5 44H47l-7-23-7 23H18Z"/><path d="M24 19h32m-16 1v10" fill="none" stroke="#fff2d5" stroke-width="2"/>',
 shoes:'<path d="M16 26h13l2 11 13 6v8H9V39Zm31 0h13l2 11 12 6v8H41v-12Z"/><path d="M9 48h35m-3 0h33" stroke="#fff2d5" stroke-width="2"/>',
 hand:'<path d="M24 37 17 27c-2-4 3-7 6-4l6 5V11q4-6 8 0v17l2-21q4-5 8 0l-1 20 3-17q4-4 7 1l-3 18 4-10q5-3 7 3l-4 22q-3 13-14 14H33q-12-7-9-21Z"/>',
 house:'<path d="M18 28h44v27H18Z"/><path d="M10 29 40 7l30 22Z" fill="#d95762"/><path d="M34 37h12v18H34Z" fill="#683a55"/><path d="M23 35h7v9h-7Zm27 0h7v9h-7Z" fill="#fff2a5"/>',
 horse:'<path d="M20 16 16 6l13 6 13-3 10 10 2 18 11 10q-2 12-16 11l-13-2-14-12-8-15Z"/><path d="M18 14q8-6 16-6l-10 10-5 23L9 48V27Z" fill="#573748"/><circle cx="42" cy="27" r="2.5" fill="#382943" stroke="none"/><ellipse cx="56" cy="49" rx="3" ry="2" fill="#382943" stroke="none"/>'
};
const colors={crown:'#f5bd44',trousers:'#7652a1',shoes:'#d75a63',hat:'#bd526c',hand:'#e5a582',house:'#c5a0d9',horse:'#ba7547'};
const emoji={fish:'🐟',cat:'🐱',dog:'🐶',egg:'🥚',apple:'🍎',ball:'⚽',goat:'🐐',sun:'☀️'};
function icon(n,color){return defs[n]?svg('<g fill="'+(color||colors[n]||'#8a67bd')+'" stroke="#4e314d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+defs[n]+'</g>'):'<span>'+emoji[n]+'</span>';}
function monkey(set,happy,last=null){
 const piece=(key,markup)=>set.includes(key)?'<g class="'+(last===key?'motion':'')+'">'+markup+'</g>':'';
 return '<g><ellipse cx="120" cy="184" rx="41" ry="6" fill="#6a4164" opacity=".16"/><path d="M148 127q42 11 41-17-1-14-17-12" fill="none" stroke="#885145" stroke-width="9" stroke-linecap="round"/><path d="M99 132v29m40-29v29m-43-60q-12 11-16 33m63-33q12 11 17 33" fill="none" stroke="#9d6651" stroke-width="13" stroke-linecap="round"/><ellipse cx="119" cy="122" rx="28" ry="30" fill="#ad7661"/><ellipse cx="119" cy="124" rx="15" ry="20" fill="#e2aa87"/><circle cx="86" cy="72" r="16" fill="#965e50"/><circle cx="153" cy="72" r="16" fill="#965e50"/><circle cx="86" cy="72" r="9" fill="#d9957b"/><circle cx="153" cy="72" r="9" fill="#d9957b"/><path d="M84 73q0-35 35-39 35 2 36 38v5q0 31-36 34-36-3-35-38Z" fill="#98604c"/><path d="M94 67q7-15 25-2 18-13 26 2v15q0 19-26 21-26-2-25-21Z" fill="#edb695"/><g fill="#432c40"><circle cx="109" cy="74" r="3"/><circle cx="129" cy="74" r="3"/><ellipse cx="119" cy="81" rx="3" ry="2"/></g><path d="'+(happy?'M109 86q10 13 20 0':'M110 93q9-8 18 0')+'" stroke="#5d393f" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M91 158q7-5 14 1l3 12H83q-3-9 8-13Zm43 1q7-6 14-1 11 4 8 13h-25Z" fill="#a16956"/>'+piece('trousers','<path d="M91 124q29 6 56 0l2 32h-18l-6-17h-11l-6 17H90Z" fill="#7652a1" stroke="#573878" stroke-width="2"/><path d="M94 130q25 4 50 0" stroke="#dcc3f0" stroke-width="3" fill="none"/>')+piece('shoes','<path d="M90 157h15l4 16H79q-6-11 11-16Zm45 0h15q17 5 11 16h-30Z" fill="#d75a63" stroke="#833345" stroke-width="2"/><path d="M78 171h30m24 0h30" stroke="#fee3bd" stroke-width="2"/>')+piece('crown','<path d="m91 25 16 8 12-20 12 20 16-8-5 26H96Z" fill="#f5bd44" stroke="#8b572e" stroke-width="2.3" stroke-linejoin="round"/><circle cx="119" cy="43" r="4" fill="#b84370"/>')+'</g>';
}
function stageArt(phase,set=[],last=null){
 const bg='<rect width="240" height="194" rx="14" fill="#f9e6ee"/><path d="M0 152q120-13 240 0v42H0Z" fill="#f3d0c9"/><path d="M0 21q119 32 240 0" stroke="#96618e" stroke-width="1.6" fill="none"/><path d="m16 25 14 3-9 13zm39 10 13 2-8 13zm120 1 14-3-5 16zm37-7 13-3-4 15z" fill="#dc839d"/><path d="m36 29 13 3-9 12zm160 3 12-3-4 14z" fill="#edab55"/>';
 const star='<path d="M193 63l4 10 10 4-10 4-4 10-4-10-10-4 10-4Zm-143 18 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#eba837"/>';
 const present='<g transform="translate(167 115) scale(.56)"><rect x="0" y="8" width="58" height="44" rx="5" fill="#d281ae"/><path d="M29 9v42M1 23h56" stroke="#ffdc82" stroke-width="8"/><path d="M29 9q-29-25-22-5 5 10 22 5m0 0Q58-16 51 4q-5 10-22 5" fill="none" stroke="#d19142" stroke-width="4"/></g>';
 if(phase===0)return svg(bg+'<g transform="translate(-17 38) scale(.79)">'+monkey([],false)+'</g>'+'<g font-size="21" transform="translate(117 72)"><text y="0">🦒</text><text x="32" y="34">🦁</text><text x="61" y="2">🦜</text></g><path d="M124 95h105" stroke="#d9a6bc" stroke-width="3" stroke-linecap="round"/>',240,194);
 if(phase===1)return svg(bg+monkey([],true)+present+'<path d="M54 116q8-8 21 1l8 6-4 6-14-3-18 6-9-7Z" fill="#d18a92"/>'+star,240,194);
 if(phase===2)return svg(bg+star+monkey(costume,true),240,194);
 return svg(bg+(set.length===3?star:'')+monkey(set,set.length>0,last),240,194);
}
const scenes=['Mike watches the party','Friends offer to help','Mike joins in as a king'];
const friends=[['Gina','🦒'],['Leo','🦁'],['Polly','🦜']];
let stage=0,seconds=180,deadline=0,timer=null,chantAt=0,feeling='',friend='',audio=null;
let order=[],orderDeck=storyMix(),dressed=[],lastDress=null,phrase=0,cmd=0,hidePicture=false,leader=false;
let mode='review',cards=postDeck(),posted=[],check=checkDeck(),checkChoice=null,answer=false;
const status=s=>{el('status').textContent=s;};
function say(text){if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){status('Say the line aloud. Device audio isn’t available.');return;}
 const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.75;
 u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')status('Say the line aloud. Device audio isn’t available.');};
 window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}
function cardsView(list,action,labels,done=[]){
 return '<div class="grid '+(list.length>4?'six':'')+'">'+list.map(n=>'<button type="button" class="tile soundcard" aria-label="'+n+'" data-act="'+action+':'+n+'"'+(done.includes(n)?' disabled':'')+'><span class="icon" aria-hidden="true">'+icon(n)+'</span>'+(labels?n:'')+'</button>').join('')+'</div>';
}
function storyCards(){
 return '<div class="grid" aria-label="Story sequence cards">'+orderDeck.map(i=>'<button type="button" class="picture" aria-label="'+scenes[i]+'" aria-pressed="'+order.includes(i)+'" data-act="scene:'+i+'">'+stageArt(i)+(order.includes(i)?'<span class="badge" aria-hidden="true">'+(order.indexOf(i)+1)+'</span>':'')+'</button>').join('')+'</div>';
}
function phase(){
 switch(stage){
 case 0:{
  const [col,n]=chant[chantAt];const line=col+' '+n+', '+col+' '+n+'. Put on your '+n+'!';
  return page('Hello! What colour is it?', '<div class="party-box"><div class="wide-art">'+icon(n,hues[col])+'</div><div><p class="tag">Picture chant '+(chantAt+1)+' of 5</p><p class="phrase">'+line+'</p>'+group(btn('warm-say','▶ Say the chant','accent'),btn('warm-prev','← Back','',!chantAt),btn('warm-next','Next clothes →'))+'</div></div>','Sing your usual hello song for 1 minute. Then point to the clothes and colours. Clap the chant. Children echo a word or mime putting the item on.');
 }
 case 1:
  return page('How does Mike feel?', '<div class="party-box"><div class="wide-art">'+stageArt(0)+'</div><div><div class="grid">'+friends.map(([n,p])=>'<button type="button" class="tile" data-act="friend:'+n+'" aria-pressed="'+(friend===n)+'"><span class="icon" aria-hidden="true">'+p+'</span>'+n+'</button>').join('')+'</div>'+group(...['Happy','Sad','Excited'].map(n=>btn('feeling:'+n,n,feeling===n?'chosen':'')))+'</div></div>'+ (audio?'<audio controls preload="metadata" src="'+audio+'"></audio>':'')+group(btn('setup','Story audio setup')),'Show Gina, Leo and Polly in fancy dress and ask how Mike feels (1 min). Listen and point in PB pp. 68–69 (3 min). Pause to notice the crown, trousers and shoes and how the friends include Mike.');
 case 2:
  return page('Put the pictures in order. Then help Mike.',storyCards()+group(btn('order-check','Check order','accent',order.length!==3),btn('order-undo','Undo','',!order.length),btn('order-reveal','Show order'),btn('order-reset','Shuffle'))+
  '<div class="party-box"><div class="wide-art">'+stageArt(3,dressed,lastDress)+'</div><div class="controls-stack">'+cardsView(costume,'dress',true,dressed)+group(btn('dress-reset','Take off costume'))+'<p class="phrase">'+['We can help!','I like your shoes.','Thank you.'][phrase]+'</p>'+group(btn('line-say','▶ Say the line'),btn('line-next','Next line →'))+'</div></div>','Order three scenes (2 min). Tap costume pieces and say “We can help” (2 min). Take turns giving the compliment and responding (1 min).');
 case 3:{
  const n=cues[cmd],line='Put on your '+n+'!';
  return page('Put on a costume. Stay on your spot.', '<div class="cue">'+(!hidePicture?'<span class="icon soundcard" aria-hidden="true" style="width:118px;margin:auto">'+icon(n)+'</span>':'')+'<strong>'+line+'</strong><p>'+(leader?'Child leader':'Teacher leader')+(hidePicture?' · no picture':' · show the gesture')+'</p></div>'+group(btn('cmd-say','▶ Say the command','accent'),btn('cmd-next','Another command →'),btn('cmd-hide',hidePicture?'Show picture':'Hide picture'),btn('cmd-leader',leader?'Switch to teacher':'Switch to child leader')),'Spend 3 minutes calling hat, shoes and trousers. Everyone mimes. Swap leaders, hide the picture and repeat without a gesture for 2 minutes.');
 }
 case 4:{
  const modes=group(...[['review','Review four pictures'],['post','Post Hh pictures'],['check','Independent check']].map(([v,n])=>btn('mode:'+v,n,mode===v?'accent':'')));
  let body='<div class="postbox" aria-label="Uppercase H and lowercase h">Hh <small>/h/</small></div>';
  if(mode==='review')body+=cardsView(h,'review',true)+group(btn('mode:post','Mix in other sounds →','accent'));
  else if(mode==='post')body+='<p class="prompt">Say the word. If it starts with /h/, post it!</p>'+cardsView(cards,'post',false,posted)+'<div class="postbox" aria-label="'+posted.length+' of 4 Hh pictures posted"><span aria-hidden="true">📮</span>'+posted.length+' / 4 posted</div>'+group(btn('post-reset','New round'),btn('mode:check','Independent check →','accent'));
  else{body='<p class="prompt">Which picture begins with /h/? Choose one without help.</p>'+cardsView(check,'solo',answer,checkChoice?[...check]:[])+group(btn('solo-answer','Show answer','',answer),btn('solo-new','New independent card'));}
  return page('Listen for the first sound.',modes+body,'Review Hh and hat, hand, house, horse (2 min). Mix in other initial sounds (2 min). Children choose and say the word or sound before posting (5 min). End with one independent choice (1 min).');
 }
 default:
  return page('Who helped Mike?', '<div class="party-box"><div class="wide-art">'+stageArt(2)+'</div><div><p class="phrase">How can we help a friend?</p>'+group(btn('reveal','Reveal story answer','accent',answer),btn('closing-say','▶ Say “We can help!”'))+(answer?'<p><strong>His friends helped him.</strong> They shared a crown, trousers and shoes.</p>':'')+'</div></div>','Give one child a turn to show how a friend can help (2 min), then sing your usual goodbye song (1 min).');
 }
}
function drawClock(){el('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');el('timer').textContent=deadline?'Pause':!seconds?'Restart timer':seconds===activities[stage][1]*60?'Start timer':'Resume';}
function stop(){if(timer)clearInterval(timer);timer=null;deadline=0;}
function tick(){if(!deadline)return;seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!seconds){stop();status('Time is up. Move on when ready.');}drawClock();}
function renderPhase(focus){el('activity').innerHTML=phase();if(focus){const a=[...el('activity').querySelectorAll('button:not(:disabled)')];const b=a.find(x=>x.dataset.act===focus)||a[0];if(b)b.focus({preventScroll:true});}}
function render(){el('steps').innerHTML=activities.map((p,i)=>'<button type="button" data-act="stage:'+i+'"'+(stage===i?' aria-current="step"':'')+'>'+(i+1)+'. '+p[0]+'</button>').join('');el('part').textContent='Activity '+(stage+1)+' of 6 · '+activities[stage][1]+' min';el('heading').textContent=activities[stage][0];el('back').disabled=!stage;el('next').disabled=stage===5;renderPhase();drawClock();}
function go(s){if(s<0||s>5||s===stage)return;stage=s;stop();seconds=activities[s][1]*60;answer=false;if(s===4&&mode==='check')checkChoice=null;
 if('speechSynthesis' in window)window.speechSynthesis.cancel();status('');render();el('steps').querySelector('[aria-current="step"]').scrollIntoView({block:'nearest',inline:'nearest'});el('heading').focus({preventScroll:true});}
function printable(){
 const set=(ns,labels)=>ns.map(n=>'<div>'+icon(n)+(labels?'<span>'+n+'</span>':'')+'</div>').join('');
 el('handout').innerHTML='<h1>Fancy Dress Party · L1 cards</h1><p class="print-small">Print one set per pair. Cut along the lines. Put the three scenes in order. For Hh, say each picture word before sorting it.</p><h2>Story scenes</h2><div class="cut scenes">'+orderDeck.map(n=>'<div>'+stageArt(n)+'</div>').join('')+'</div><h2>Costume cards</h2><div class="cut art">'+set(costume,true)+'</div><h2>Post the Hh pictures</h2><div class="cut art">'+set(cards,false)+'</div><p class="print-small">Teacher key: hat, hand, house, horse. You can use any two distractors with one Hh card for an independent choice.</p>';
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button[data-act]');if(!t||t.disabled)return;const [a,b]=t.dataset.act.split(':');let f='';
 switch(a){
 case 'stage':go(Number(b));return;
 case 'back':go(stage-1);return;
 case 'next':go(stage+1);return;
 case 'timer':if(deadline){tick();stop();}else{if(!seconds)seconds=activities[stage][1]*60;deadline=Date.now()+seconds*1000;timer=setInterval(tick,220);}drawClock();return;
 case 'timer-reset':stop();seconds=activities[stage][1]*60;status('');drawClock();return;
 case 'print':printable();window.print();return;
 case 'setup':el('prep').open=true;el('prep').scrollIntoView({block:'nearest'});return;
 case 'warm-prev':chantAt--;break;
 case 'warm-next':chantAt=(chantAt+1)%chant.length;break;
 case 'warm-say':{const [col,n]=chant[chantAt];say(col+' '+n+'. '+col+' '+n+'. Put on your '+n+'!');return;}
 case 'friend':friend=b;f='What is '+b+' wearing? Look at the book picture.';break;
 case 'feeling':feeling=b;f='What in the picture makes you think Mike feels '+b.toLowerCase()+'?';break;
 case 'scene':{const i=Number(b);order=order.includes(i)?order.filter(x=>x!==i):[...order,i];break;}
 case 'order-undo':order=order.slice(0,-1);break;
 case 'order-check':f=order.join('')==='012'?'That’s the order. Tell the story with “first, then, last”.':'Try again. What happened before Mike joined the party?';break;
 case 'order-reveal':order=[0,1,2];f='First Mike watches. Then his friends help. Last he joins the party.';break;
 case 'order-reset':order=[];orderDeck=storyMix();break;
 case 'dress':if(!dressed.includes(b))dressed=[...dressed,b];lastDress=b;f=dressed.length===3?'Mike is ready to join the party!':'We can help! Mike has '+(b==='crown'?'a crown':b)+'.';break;
 case 'dress-reset':dressed=[];lastDress=null;break;
 case 'line-next':phrase=(phrase+1)%3;lastDress=null;break;
 case 'line-say':say(['We can help!','I like your shoes.','Thank you.'][phrase]);return;
 case 'cmd-next':cmd=(cmd+1)%cues.length;break;
 case 'cmd-say':say('Put on your '+cues[cmd]+'!');return;
 case 'cmd-hide':hidePicture=!hidePicture;break;
 case 'cmd-leader':leader=!leader;hidePicture=leader;break;
 case 'mode':mode=b;if(b==='check'){check=checkDeck();checkChoice=null;answer=false;}break;
 case 'review':say(b);return;
 case 'post':if(h.includes(b)){posted=[...posted,b];f=posted.length===4?'All four posted! Say hat, hand, house, horse.':'Posted: '+b+'. Say its first sound.';}else f='That picture starts with a different sound. Try another.';break;
 case 'post-reset':cards=postDeck();posted=[];break;
 case 'solo':checkChoice=b;f=h.includes(b)?'Yes, '+b+' begins with /h/.':'That picture begins with a different sound.';break;
 case 'solo-answer':answer=true;checkChoice=checkChoice||'shown';f='The /h/ picture is '+check.find(n=>h.includes(n))+'.';break;
 case 'solo-new':checkChoice=null;answer=false;check=checkDeck();break;
 case 'reveal':answer=true;break;
 case 'closing-say':say('We can help!');return;
 case 'clearfiles':if(audio)URL.revokeObjectURL(audio);audio=null;document.querySelectorAll('[data-file]').forEach(i=>i.value='');el('file-status').textContent='Audio cleared.';break;
 default:return;
 }
 status(f);renderPhase(e.detail===0?t.dataset.act:null);
});
document.addEventListener('change',e=>{
 const i=e.target;if(i.dataset.file!=='audio'||!i.files?.length)return;const f=i.files[0];
 if(!f.type.startsWith('audio/')){el('file-status').textContent='Choose a supported audio file.';i.value='';return;}
 if(audio)URL.revokeObjectURL(audio);audio=URL.createObjectURL(f);el('file-status').textContent='Audio is ready in Story: The Party.';renderPhase();
});
window.addEventListener('beforeprint',printable);
el('hero').innerHTML=stageArt(2);render();
})();