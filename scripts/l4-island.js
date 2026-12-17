(() => {
'use strict';
const activities=[['Pack a Bag',3],['Read The Island',5],['Order and Prepare',6],['Weather Journey',5],['Listen, Build and Read',10],['Word Match Up',8],['Choose What Helps',3]];
const weather={
 rainy:['🌧️','Mime getting wet.','umbrella'], windy:['💨','Hold on to your hat!',''],
 cold:['🥶','Hug yourself and shiver.','coat'], sunny:['☀️','Stretch and smile in the sunshine.','hat'],
 snowy:['❄️','Pretend to catch a snowflake.','coat'], hot:['🌡️','Fan your face.','hat']
};
const gear={umbrella:['☂️','an umbrella'],coat:['🧥','a warm coat'],hat:['👒','a sun hat']};
const base=['rainy','cold','sunny'], allWeather=Object.keys(weather), mimes=['rainy','windy','cold','sunny'];
const words=['sip','rip','zip'], sight=['red','down','come','play','am'];
const btn=(action,label,cls='',disabled=false)=>'<button type="button" data-act="'+action+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
const mix=(a)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const pictureOrder=()=>{const a=mix([0,1,2]);return a.every((v,i)=>v===i)?[2,0,1]:a;};
const el=id=>document.getElementById(id);
const files=[null,null,null];
let audioFile=null, stage=0, seconds=180, deadline=0, ticker=null;
let bag=[],cue='rainy', seqDisplay=pictureOrder(), seq=[], seqGear=null;
let mime=-1,mimeWord=false,mimeDeck=[...mimes], wordIndex=0, letters=[], phonMode='build', passed=false, phonTiles=null;
let flash=0,sightMode='cards',rowOne=[...sight],rowTwo=mix(sight),selected=null,matched=[],exitCheck=0;
let finalIndex=0,finalWord=false,finalGear=null;

function art(w){
 const palettes={rainy:['#b8cddb','#4e8493','#557867'],windy:['#c9e8e4','#3c919a','#6a9053'],cold:['#d2e1ec','#6c9ba7','#708477'],sunny:['#b8e7ed','#43a49f','#76a95b'],snowy:['#c2d6ec','#6195a8','#a3bdab'],hot:['#fbe1ab','#5d9ea0','#899a52']};
 const [sky,sea,leaf]=palettes[w];
 const cloud='<g fill="'+(w==='rainy'?'#6f8597':'#f9fbfc')+'"><path d="M25 35c-3-9 8-17 17-16 3-14 29-17 37-3 12-4 27 4 26 13 8 0 12 7 10 12H32Z"/><path d="M180 35c2-7 8-11 16-9 4-9 19-10 24 0 8-3 14 1 15 9Z"/></g>';
 const rays='<g stroke="#ffb337" stroke-width="4" stroke-linecap="round"><path d="M205 8v6m0 49v6m-32-32h6m49 0h7m-53-22 4 4m35 35 4 4m0-43-4 4m-35 35-4 4"/></g><circle cx="205" cy="37" r="19" fill="#ffca5b"/>';
 const streak='<g stroke="#386579" stroke-width="2.4" stroke-linecap="round"><path d="m38 47-7 12m23-14-7 12m22-14-7 12m22-12-7 12m22-12-7 12m-46 5-7 12m24-13-7 12m24-13-7 12m24-13-7 12m-47 3-7 12m23-13-7 12m22-13-7 12m22-13-7 12"/></g>';
 const gust='<path d="M13 50h103q15-2 9-12m-87 25h98q18 0 16-12m-21 32h82q11 0 12-10" fill="none" stroke="#f7fcfd" stroke-width="3" stroke-linecap="round"/>';
 const flakes='<g fill="#fff"><circle cx="30" cy="53" r="3"/><circle cx="84" cy="58" r="4"/><circle cx="121" cy="43" r="3"/><circle cx="152" cy="73" r="4"/><circle cx="215" cy="54" r="4"/><circle cx="59" cy="80" r="3"/><circle cx="183" cy="87" r="3"/></g>';
 const plant='<path d="M161 120q6-29-2-52" fill="none" stroke="#864e39" stroke-width="6" stroke-linecap="round"/><path d="M160 68q-16-22-39-10 17-1 30 14-28-7-39 9 22-6 43-5-19 7-20 21 13-14 26-20 17 3 25 17 2-17-18-23 20-8 38 1-7-18-35-8 12-10 26-7-15-16-37 11" fill="'+leaf+'"/>';
 return '<svg viewBox="0 0 256 160" focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="256" height="160" fill="'+sky+'"/>'+((w==='sunny'||w==='hot')?rays:cloud)+'<path d="M0 91q43-7 88 0t84-1 84-2v72H0Z" fill="'+sea+'"/><path d="M2 117q18-5 37 0t43 1m99-15q18-4 33 0t39 0M16 142q22-4 39 0m139 2q18-4 40 0" fill="none" stroke="#d1f2e5" stroke-opacity=".8" stroke-width="2.3" stroke-linecap="round"/><path d="M63 125q7-10 24-13 16-17 37-10 21-8 47 6 22 0 34 13l-5 12q-77 22-135 1Z" fill="'+(w==='snowy'?'#fbfbf4':'#f6d49a')+'"/><path d="M79 128q49-13 106 0" fill="none" stroke="#b58959" stroke-opacity=".45" stroke-width="2"/>'+plant+(w==='rainy'?streak:w==='windy'?gust:w==='snowy'?flakes:w==='cold'?'<path d="M154 83q7 5 16-2l2 5q-7 6-17 2zm13 4 12 4-2 5-10-5z" fill="#d35c47"/>':'')+'</svg>';
}
const img=(url,alt)=>'<img src="'+url+'" alt="'+alt+'">';
function story(i){return files[i]?img(files[i],'Teacher’s story picture'):art(base[i]);}
function say(str){
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){status('Audio is unavailable on this device. Say it aloud for the class.');return;}
 const utterance=new SpeechSynthesisUtterance(str);utterance.lang='en-GB';utterance.rate=.76;
 utterance.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')status('Audio is unavailable on this device. Say it aloud for the class.');};
 window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
}
const status=s=>{el('status').textContent=s;};
const panel=(prompt,body,note)=>'<p class="prompt">'+prompt+'</p>'+body+(note?'<p class="teacher"><strong>Teacher:</strong> '+note+'</p>':'');
const actions=(...items)=>'<div class="actions">'+items.join('')+'</div>';
const picture=(i,rank)=>'<button type="button" class="picture" aria-label="'+(files[i]?'Story picture':'Picture featuring '+base[i]+' weather')+'" aria-pressed="'+Boolean(rank)+'" data-act="seq:'+i+'">'+story(i)+(rank?'<span class="badge" aria-hidden="true">'+rank+'</span>':'')+'</button>';
function gears(kind,picked){
 return '<div class="grid">'+Object.keys(gear).map(k=>'<button type="button" class="tile" data-act="'+kind+':'+k+'" aria-pressed="'+(Array.isArray(picked)?picked.includes(k):picked===k)+'"><span class="icon" aria-hidden="true">'+gear[k][0]+'</span>'+gear[k][1]+'</button>').join('')+'</div>';
}
function weatherButtons(){return '<div class="grid six">'+allWeather.map(w=>'<button type="button" class="tile" data-act="cue:'+w+'" aria-pressed="'+(cue===w)+'"><span class="icon" aria-hidden="true">'+weather[w][0]+'</span>'+w+'</button>').join('')+'</div>';}
function srow(ws,side){return '<div class="wordrow" role="group" aria-label="'+(side?'Match cards':'Read cards')+'">'+ws.map(w=>'<button type="button" data-act="'+(side?'match-b:':'match-a:')+w+'" aria-pressed="'+(!side&&selected===w)+'" data-matched="'+matched.includes(w)+'"'+(matched.includes(w)?' disabled':'')+'>'+w+'</button>').join('')+'</div>';}
function makePhonTiles(){const w=words[wordIndex];let arr=mix([...w,'a','t']);if(arr.slice(0,w.length).join('')===w)arr.push(arr.shift());return arr;}
function phonReadCard(w){return '<div class="readcard">'+w+'</div>';}
function phase(){
 switch(stage){
 case 0:
  return panel('What shall we pack?', '<div class="cue"><span class="icon" aria-hidden="true">🎒</span><strong>'+ (bag.length?bag.map(k=>gear[k][0]).join(' '):'Our island bag')+'</strong></div>'+gears('bag',bag)+actions(btn('bag-reset','Empty bag')),'Sing your usual hello song. Show the real bag and three items. Ask: “Which item might help in rain? What if it’s cold?” Have children say why before tapping.');
 case 1:
  return panel('Look, listen and predict.', '<div class="wide-art">'+art(cue)+'</div>'+weatherButtons()+ (audioFile?'<audio controls preload="metadata" src="'+audioFile+'"></audio>':'')+actions(btn('setup','Story picture and audio setup')), 'Read <em>The Island</em> from PB pp. 68–69 (class audio CD 2, track 47, if available). Keep the book pictures visible. When the weather changes, pause and ask “What’s the weather like?” and “What might help next?” The screen shows supporting weather cues, not the book itself.');
 case 2:
  return panel('Tap the three pictures in story order.', '<div class="grid" role="group" aria-label="Pictures to sequence">'+seqDisplay.map(i=>picture(i,seq.indexOf(i)+1)).join('')+'</div>'+actions(btn('seq-check','Check order','accent',seq.length!==3),btn('seq-undo','Undo', '',!seq.length),btn('seq-shuffle','Shuffle again'),btn('seq-reveal','Show order'))+'<p class="prompt">Choose something to pack and say why.</p>'+gears('seq-gear',seqGear), 'Pairs use the printable cards or point to the three book moments. The built-in sequence is a practice example; add your images in Teacher setup in the book’s order for a story-specific check. Model “First … then … last …” and “I’ll pack ___ because it’s ___.”');
 case 3:{
  const w=mimeDeck[mime];
  return panel('Stay on your floor spot. Ready to mime?', '<div class="cue">'+(w?'<span class="icon" aria-hidden="true">'+weather[w][0]+'</span><strong>'+(mimeWord?'It’s '+w+'!':'Guess the weather')+'</strong><p>'+weather[w][1]+'</p>':'<span class="icon" aria-hidden="true">🏝️</span><strong>Get ready</strong>')+'</div>'+actions(btn('mime-next',w?'Next weather':'Start journey','accent'),btn('mime-show','Reveal weather','',!w||mimeWord),btn('mime-mix','Shuffle four cues')),'Cue getting wet, holding a hat, shivering and enjoying sunshine. Children mime without moving off their spots. Invite them to name each kind of weather before revealing it.');
 }
 case 4:{
  let body='';
  if(phonMode==='build'){
   phonTiles=phonTiles||makePhonTiles();
   body='<p class="tag">Word '+(wordIndex+1)+' of 3 · three sounds</p><div class="letters" aria-label="Three sound boxes">'+[0,1,2].map(i=>'<span class="soundbox" aria-label="Sound '+(i+1)+(letters[i]===undefined?', empty':', '+phonTiles[letters[i]])+'">'+(letters[i]===undefined?'':phonTiles[letters[i]])+'</span>').join('')+'</div><div class="letters" role="group" aria-label="Letter tiles">'+phonTiles.map((l,i)=>btn('letter:'+i,l,'letter',letters.includes(i)||passed)).join('')+'</div>'+actions(btn('phon-say','▶ Hear the word','accent'),btn('phon-check','Check word','',letters.length!==3||passed),btn('phon-undo','Undo','',!letters.length||passed),btn('phon-next',wordIndex<2?'Next word →':'Read the sentence →','',!passed),btn('phon-reset','Start build again'));
  }else if(phonMode==='sentence'){
   body=phonReadCard('I can sip.')+actions(btn('transfer-show','New card from print →','accent'),btn('phon-reset','Back to word building'));
  }else{
   body=phonReadCard('tip')+actions(btn('phon-reset','Back to word building'));
  }
  return panel(phonMode==='build'?'Listen. Tap three sounds. Read the word.':phonMode==='sentence'?'Read the whole sentence together.':'Read this new card without a cue.',body,'Say <em>sip, rip, zip</em> one at a time, or use Hear the word. Have children tap the sounds before building, then blend and read aloud. Read “I can sip” together, then ask one child to read the new card without audio or a picture.');
 }
 case 5:{
  const controls=actions(btn('sight-cards','Flashcards',sightMode==='cards'?'accent':''),btn('sight-match','Match pairs',sightMode==='match'?'accent':''),btn('sight-exit','Uncued check',sightMode==='exit'?'accent':''));
  let body='';
  if(sightMode==='cards')body=phonReadCard(sight[flash])+actions(btn('flash-back','← Previous card','',flash===0),btn('flash-next','Next card →','',flash===4))+'<p>Card '+(flash+1)+' of 5</p>';
  else if(sightMode==='match')body='<p>Pick a word from the top row. Find the same word in the bottom row.</p>'+srow(rowOne,0)+srow(rowTwo,1)+actions(btn('match-reset','Shuffle and play again'));
  else body=phonReadCard(exitCheck?'red':'am')+actions(btn('check-prev','← Previous word','',!exitCheck),btn('check-next','Next word →','',!!exitCheck));
  return panel('Read it. Match it. Read it again.',controls+body,'Read each flashcard, then match it to identical print. Pairs reread the printed cards together. End by showing <strong>am</strong> and <strong>red</strong> without cues.');
 }
 default:{
  const w=base[finalIndex];
  return panel('Name the weather. What would help?', '<div class="wide-art">'+story(finalIndex)+'</div>'+ (finalWord?'<p class="prompt">'+(files[finalIndex]?'Ask a learner to name the weather in your picture.':'It’s '+w+'.')+'</p>':'')+gears('final-gear',finalGear)+actions(btn('final-reveal','Reveal weather','',finalWord||!!files[finalIndex]),btn('final-next','Another picture','accent')), 'Ask one learner to name the weather before choosing gear. Ask “Why does it help?” using the picture as evidence. Sing your usual goodbye song.');
 }
 }
}
function render(){el('steps').innerHTML=activities.map((a,i)=>'<button type="button" data-act="stage:'+i+'"'+(stage===i?' aria-current="step"':'')+'>'+(i+1)+'. '+a[0]+'</button>').join('');el('part').textContent='Activity '+(stage+1)+' of 7  ·  '+activities[stage][1]+' min';el('heading').textContent=activities[stage][0];el('activity').innerHTML=phase();el('back').disabled=stage===0;el('next').disabled=stage===6;drawClock();}
function renderPhase(focusAction){el('activity').innerHTML=phase();if(focusAction){const choices=[...el('activity').querySelectorAll('button:not(:disabled)')];const target=choices.find(b=>b.dataset.act===focusAction)||choices[0];if(target)target.focus({preventScroll:true});}}
function drawClock(){el('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');el('timer').textContent=deadline?'Pause':seconds===0?'Restart timer':seconds===activities[stage][1]*60?'Start timer':'Resume';}
function stopTimer(){if(ticker)clearInterval(ticker);ticker=null;deadline=0;}
function tick(){if(!deadline)return;seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(seconds===0){stopTimer();status('Time is up. Move on when the class is ready.');}drawClock();}
function change(i){if(i<0||i>=activities.length||i===stage)return;stage=i;stopTimer();seconds=activities[i][1]*60;if('speechSynthesis' in window)window.speechSynthesis.cancel();status('');render();el('steps').querySelector('[aria-current="step"]').scrollIntoView({block:'nearest',inline:'nearest'});el('heading').focus({preventScroll:true});}
function handout(){
 el('handout').innerHTML='<h1>Island Weather · L4 pair cards</h1><p class="print-small">Print one set per pair. Cut along the dashed lines. The bottom two rows are a sight-word matching set.</p><h2>Picture sequence</h2><div class="cut">'+seqDisplay.map(i=>'<div class="print-pic">'+story(i)+'</div>').join('')+'</div><h2>What would you pack?</h2><div class="cut">'+Object.values(gear).map(g=>'<div>'+g[0]+' '+g[1]+'</div>').join('')+'</div><h2>Short i and -ip</h2><div class="cut words">'+['s','r','z','i','p','sip','rip','zip','tip','I can sip.'].map(w=>'<div>'+w+'</div>').join('')+'</div><h2>Word match</h2><div class="cut words">'+[...sight,...['play','am','red','come','down']].map(w=>'<div>'+w+'</div>').join('')+'</div>';
}
function resetPhon(){wordIndex=0;letters=[];passed=false;phonMode='build';phonTiles=null;}
function resetMatch(){matched=[];selected=null;rowOne=mix(sight);rowTwo=mix(sight);if(rowOne.every((w,i)=>w===rowTwo[i]))rowTwo.push(rowTwo.shift());}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-act]');if(!button||button.disabled)return;
 const [a,b]=button.dataset.act.split(':'); const keyboard=e.detail===0?button.dataset.act:null;let feedback='';
 switch(a){
 case 'stage':change(Number(b));return;
 case 'back':change(stage-1);return;
 case 'next':change(stage+1);return;
 case 'timer':
  if(deadline){tick();stopTimer();}else{if(!seconds)seconds=activities[stage][1]*60;deadline=Date.now()+seconds*1000;ticker=setInterval(tick,220);}drawClock();return;
 case 'timer-reset':stopTimer();seconds=activities[stage][1]*60;drawClock();status('');return;
 case 'print':handout();window.print();return;
 case 'setup':el('prep').open=true;el('prep').scrollIntoView({block:'nearest'});return;
 case 'bag':bag=bag.includes(b)?bag.filter(k=>k!==b):[...bag,b];feedback=bag.includes(b)?'Packed '+gear[b][1]+'. Ask which weather it helps with.':'Took '+gear[b][1]+' out.';break;
 case 'bag-reset':bag=[];break;
 case 'cue':cue=b;feedback='It’s '+b+'. What might help?';break;
 case 'seq':{
  const i=Number(b);if(seq.includes(i))seq=seq.filter(x=>x!==i);else if(seq.length<3)seq=[...seq,i];break;
 }
 case 'seq-check':feedback=seq.every((v,i)=>v===i)?'That’s the order. Say the whole sequence together.':'Not quite. Look at the story and try again.';break;
 case 'seq-undo':seq=seq.slice(0,-1);break;
 case 'seq-shuffle':seqDisplay=pictureOrder();seq=[];seqGear=null;break;
 case 'seq-reveal':seq=[0,1,2];feedback=files.every(Boolean)?'Here is the story order you set.':'Here is the practice order. Compare it with the book.';break;
 case 'seq-gear':seqGear=b;feedback='Say: “I’ll pack '+gear[b][1]+' because it’s ___.”';break;
 case 'mime-next':mime=(mime+1)%mimeDeck.length;mimeWord=false;break;
 case 'mime-show':mimeWord=true;break;
 case 'mime-mix':mimeDeck=mix(mimes);mime=-1;mimeWord=false;break;
 case 'phon-say':say(words[wordIndex]);return;
 case 'letter':if(letters.length<3)letters=[...letters,Number(b)];break;
 case 'phon-undo':letters=letters.slice(0,-1);break;
 case 'phon-check':passed=letters.map(i=>phonTiles[i]).join('')===words[wordIndex];feedback=passed?'That’s it! Blend the sounds and read it aloud.':'Listen again. Use Undo to change a letter.';break;
 case 'phon-next':if(!passed)return;if(wordIndex<2){wordIndex++;letters=[];passed=false;phonTiles=null;}else phonMode='sentence';break;
 case 'transfer-show':phonMode='transfer';break;
 case 'phon-reset':resetPhon();break;
 case 'sight-cards':sightMode='cards';break;
 case 'flash-back':flash=Math.max(0,flash-1);break;
 case 'flash-next':flash=Math.min(sight.length-1,flash+1);break;
 case 'sight-match':sightMode='match';break;
 case 'sight-exit':sightMode='exit';exitCheck=0;break;
 case 'match-a':selected=b;feedback='Now read the bottom row and find the same word.';break;
 case 'match-b':
  if(selected===null){feedback='Choose a word from the top row first.';break;}
  if(selected===b){matched=[...matched,b];selected=null;feedback=matched.length===sight.length?'All five matched. Read the words again with your partner.':'A match! Read both cards aloud.';}
  else feedback='Not a match yet. Look closely at both words.';break;
 case 'match-reset':resetMatch();break;
 case 'check-prev':exitCheck=0;break;
 case 'check-next':exitCheck=1;break;
 case 'final-reveal':finalWord=true;break;
 case 'final-next':finalIndex=(finalIndex+1)%3;finalWord=false;finalGear=null;break;
 case 'final-gear':
  finalGear=b;feedback=files[finalIndex]?'Explain what this item would help with.':weather[base[finalIndex]][2]===b?'That could help! Tell us why.':'Would another item help more? Tell us why you chose this one.';break;
 case 'clearfiles':
  files.forEach((u,i)=>{if(u)URL.revokeObjectURL(u);files[i]=null;});if(audioFile)URL.revokeObjectURL(audioFile);audioFile=null;
  document.querySelectorAll('[data-file]').forEach(input=>input.value='');el('file-status').textContent='Restored the original cues and cleared the audio.';break;
 default:return;
 }
 status(feedback);renderPhase(keyboard);
});
document.addEventListener('change',e=>{
 const input=e.target;const k=input.dataset.file;if(k===undefined)return;
 const file=input.files?.[0];if(!file)return;
 const kind=k==='audio'?'audio/':'image/';
 if(!file.type.startsWith(kind)){el('file-status').textContent='Choose a supported '+kind.slice(0,-1)+' file.';input.value='';return;}
 if(k==='audio'){if(audioFile)URL.revokeObjectURL(audioFile);audioFile=URL.createObjectURL(file);}
 else{if(files[k])URL.revokeObjectURL(files[k]);files[k]=URL.createObjectURL(file);seq=[];finalWord=false;finalGear=null;}
 el('file-status').textContent=k==='audio'?'Audio is ready in Read The Island.':(files.every(Boolean)?'All three pictures are ready for sequencing.':'Story picture '+(Number(k)+1)+' is ready.');
 renderPhase();
});
window.addEventListener('beforeprint',handout);
resetMatch();el('hero').innerHTML=art('sunny');render();
})();