'use strict';
function svg(view, body) {
  return '<svg aria-hidden="true" viewBox="'+view+'" stroke="#25335e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
}
const clothes = {
  'T-shirt':['25 138 190 112','<path fill="#ff765f" d="M90 148l-56 24 15 37 20-8v39h102v-39l20 8 15-37-56-24q-30 30-60 0Z"/><path fill="#ffe452" d="M120 172l8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3Z"/>'],
  trousers:['50 208 140 106','<path fill="#5886eb" d="M63 216h114l5 86h-52l-10-47-10 47H58Z"/><path fill="none" d="M64 230h112m-91 0q0 17-22 19m92-19q0 17 22 19"/>'],
  dress:['25 137 190 158','<path fill="#ba87ee" d="M90 148l-56 24 15 37 23-8-30 73q78 23 156 0l-30-73 23 8 15-37-56-24q-30 30-60 0Z"/><path stroke="#fff" stroke-width="10" d="M76 206h88m-101 53q57 16 114 0"/><circle cx="120" cy="206" r="11" fill="#ffdf53"/>'],
  shoes:['25 277 190 60',[0,1].map(i=>'<g class="pip-shoe pip-shoe-'+(i?'right':'left')+'"><g transform="'+(i?'translate(240 0) scale(-1 1)':'')+'"><path fill="#ffb632" d="M58 288h50l4 38H34q-3-24 24-24Z"/><path stroke="white" stroke-width="6" d="M41 319h64m-43-20 6 7m7-8 6 7"/></g></g>').join('')]
};
const worn = new Map();
let queuedMotion = null;

const pipDefs = `
  <defs>
    <linearGradient id="pip-face-shade" x2=".8" y2="1">
      <stop stop-color="#b5f2b9"/><stop offset=".49" stop-color="#79e3ab"/><stop offset="1" stop-color="#36bb9c"/>
    </linearGradient>
    <linearGradient id="pip-body-shade" x2=".8" y2="1">
      <stop stop-color="#8ae6b2"/><stop offset="1" stop-color="#25a987"/>
    </linearGradient>
    <linearGradient id="pip-horn-shade" x2=".7" y2="1">
      <stop stop-color="#fff194"/><stop offset="1" stop-color="#f8a94e"/>
    </linearGradient>
    <linearGradient id="pip-belly-shade" x2=".4" y2="1">
      <stop stop-color="#eff8c4"/><stop offset="1" stop-color="#a7e8a9"/>
    </linearGradient>
    <radialGradient id="pip-iris-shade">
      <stop stop-color="#152744"/><stop offset=".76" stop-color="#243458"/><stop offset="1" stop-color="#517e9d"/>
    </radialGradient>
    <radialGradient id="pip-halo">
      <stop stop-color="#fff8ef" stop-opacity=".85"/><stop offset="1" stop-color="#fff8ef" stop-opacity="0"/>
    </radialGradient>
    <path id="pip-arm-rest" d="M66 159Q39 153 24 179 6 203 11 219q5 14 19 10 20-5 41-45Z"/>
    <path id="pip-arm-up" d="M65 179q-31-10-47-43-11-18 0-27 11-7 19 5l27 34 14 12Z"/>
    <path id="pip-arm-in" d="M66 163q-31 8-44 37-6 14 5 24 19 13 43-2l18-11q9-9 1-17-7-8-19-2l-15 7 20-22Z"/>
    <path id="pip-glint" d="M0-10Q1-1 10 0 1 1 0 10-1 1-10 0-1-1 0-10Z"/>
  </defs>`;
const bothArms = (pose,cls) => `<g class="${cls}" fill="url(#pip-body-shade)">
  <use href="#pip-arm-${pose}"/><use href="#pip-arm-${pose}" transform="translate(240 0) scale(-1 1)"/>
</g>`;
const pipLeg = d => `<path fill="url(#pip-body-shade)" d="${d}"/>`;
function pipFace() {
  return `<g class="pip-face">
    <path fill="url(#pip-horn-shade)" d="M55 68Q22 52 33 11q9 23 48 30m104 27q34-17 22-57-10 23-48 30"/>
    <path fill="url(#pip-face-shade)" d="M28 105Q25 37 96 35L89 14q22 1 35 18l19-20 1 25q70 2 69 67-1 59-93 59t-92-58Z"/>
    <path fill="none" stroke="#d8f8bd" stroke-width="5" d="M44 76q12-22 40-28m75 3q24 6 36 25"/>
    <g fill="#4ab995" stroke="none" opacity=".8"><circle cx="67" cy="63" r="3"/><circle cx="74" cy="58" r="2"/><circle cx="163" cy="57" r="2.8"/><circle cx="171" cy="61" r="2"/></g>
    <g class="pip-open-eyes">${[84,156].map((x,i)=>`<g>
      <ellipse cx="${x}" cy="89" rx="26" ry="29" fill="#fffff3"/>
      <ellipse cx="${x+(i?-3:3)}" cy="91" rx="12" ry="16" fill="url(#pip-iris-shade)" stroke="none"/>
      <circle cx="${x-1}" cy="85" r="4.3" fill="white" stroke="none"/>
      <circle cx="${x+5}" cy="96" r="1.8" fill="#cefaf6" stroke="none"/>
    </g>`).join('')}</g>
    <g class="pip-happy-eyes" fill="none" stroke-width="4">
      <path d="M62 94q21-24 42 0m31 0q21-24 42 0"/>
    </g>
    <g fill="#ffb5af" stroke="none"><ellipse cx="50" cy="119" rx="14" ry="7"/><ellipse cx="190" cy="119" rx="14" ry="7"/>
      <path d="M47 119h2m5-2h1m131 2h2m5-2h1" fill="none" stroke="#e67979" stroke-width="2"/></g>
    <path d="M91 125q29 8 58 0-4 24-29 24t-29-24Z" fill="#25335e"/>
    <path d="M102 129l7 9 6-7m10 0 6 7 7-9" fill="#fffdf3" stroke="none"/>
    <path d="M111 144q8-7 18 0-8 5-18 0" fill="#e98baa" stroke="none"/>
  </g>`;
}
const moves = {'T-shirt':'shirt',dress:'dress',trousers:'trousers',shoes:'shoes'};
function monster(motion) {
  const garments=['trousers','T-shirt','dress','shoes'].filter(x=>worn.has(x)).map(item=>
    `<g ${item===motion?'class="pip-new" ':''}data-worn="${item}">${piece(item,worn.get(item))}</g>`
  ).join('');
  const glints = [[43,130],[201,116],[25,256],[211,254],[92,28],[166,32]].map(([x,y],i)=>
    `<g transform="translate(${x} ${y})"><use class="pip-glint" style="--delay:${i*24}ms" href="#pip-glint" fill="${i%2?'#fff5b4':'#fff'}" stroke="#d9a153" stroke-width="1.2"/></g>`
  ).join('');
  return svg('-30 -27 300 380',`
    ${pipDefs}
    <circle cx="120" cy="150" r="147" fill="url(#pip-halo)" stroke="none"/>
    <ellipse cx="120" cy="326" rx="98" ry="13" fill="#725268" opacity=".15" stroke="none"/>
    <ellipse cx="120" cy="326" rx="75" ry="7" fill="#47395f" opacity=".12" stroke="none"/>
    <g class="pip-stage${motion?' pip-move-'+moves[motion]:''}" data-dressing="${motion||''}">
      <g class="pip-character">
        ${bothArms('rest','pip-rest-arms')}
        ${bothArms('up','pip-reach-arms')}
        ${bothArms('in','pip-tug-arms')}
        <path fill="url(#pip-body-shade)" d="M75 143Q120 129 165 143q23 19 18 74l-7 53q-13 18-56 17t-56-17l-7-53q-5-55 18-74Z"/>
        ${pipLeg('M65 249q17-13 52 0l-10 52q4 17-11 20H55q-16-2-12-13 5-10 21-12Z')}
        ${pipLeg('M175 249q-17-13-52 0l10 52q-4 17 11 20h41q16-2 12-13-5-10-21-12Z')}
        <path fill="url(#pip-belly-shade)" stroke="none" d="M88 180q32-23 64 0 25 24 12 62-14 28-44 26-30 2-44-26-13-38 12-62Z"/>
        ${garments}
        ${pipFace()}
      </g>
      <g class="pip-glints">${glints}</g>
    </g>`);
}

const $ = id => document.getElementById(id);
const colours = {
  red: ['#eb515d','#ffecee','#ed9ba3','#fff4d8'],
  blue: ['#4181e2','#edf4ff','#a2bff1','#fff7df'],
  green: ['#31aa64','#eaf9ef','#94d5ac','#fff6db'],
  yellow: ['#ffd033','#fff8d9','#e8c85b','#a55b24']
};
const labels = {'T-shirt':'T-shirt',trousers:'Trousers',dress:'Dress',shoes:'Shoes'};
const originalFills = {'T-shirt':'#ff765f',trousers:'#5886eb',dress:'#ba87ee',shoes:'#ffb632'};
function piece(item,colour) {
  const [ink,,,trim]=colours[colour];
  let shape=clothes[item][1].replaceAll(originalFills[item],ink);
  if(item==='T-shirt') shape=shape.replace('#ffe452',trim);
  if(item==='dress') shape=shape.replace('#ffdf53',trim);
  return shape;
}
const rounds = [
  ['T-shirt','red','colour'],['shoes','blue','clothes'],
  ['trousers','green','colour'],['dress','yellow','clothes'],
  ['shoes','yellow','colour'],['T-shirt','green','clothes'],
  ['dress','blue','colour'],['trousers','red','clothes']
];
let mode='match',index=0,selected='T-shirt',done=false,finished=false;
let available='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const phrase = () => {
  const [item,colour]=rounds[index];
  return `Put on the ${colour} ${item}.`;
};
function speak(message) {
  if(!available) return;
  window.speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(message);
  voice.lang='en-GB';voice.rate=.8;
  window.speechSynthesis.speak(voice);
}
function equip(item,colour) {
  if(item==='dress'){worn.delete('T-shirt');worn.delete('trousers');}
  else if(item!=='shoes')worn.delete('dress');
  worn.set(item,colour);
}
function draw() { const motion=queuedMotion; queuedMotion=null; $('art').innerHTML=monster(motion); }
function sayFeedback(message='',type='') {
  $('feedback').textContent=message;
  $('feedback').className=`feedback ${type}`;
}
function clothingRound() {
  return mode==='match' && rounds[index][2]==='clothes';
}
function tileOptions() {
  return clothingRound()
    ? Object.entries(labels).map(([item,label])=>({item,colour:rounds[index][1],label}))
    : Object.keys(colours).map(colour=>({item:selected,colour,label:colour[0].toUpperCase()+colour.slice(1)}));
}
function tiles() {
  $('items').innerHTML=tileOptions().map(({item,colour,label})=>{
    const [,wash,border]=colours[colour];
    return `<button class="tile" type="button" data-item="${item}" data-colour="${colour}" style="--wash:${wash};--tile:${border}">${svg(clothes[item][0],piece(item,colour))}<span>${label}</span></button>`;
  }).join('');
  states();
}
function states() {
  const [targetItem,targetColour]=rounds[index];
  for(const button of $('items').children){
    const {item,colour}=button.dataset;
    const active=mode==='free'?worn.get(item)===colour:done&&targetItem===item&&targetColour===colour;
    button.setAttribute('aria-pressed',String(active));button.disabled=done||finished;
  }
  for(const button of $('categories').children) button.setAttribute('aria-pressed',String(button.dataset.item===selected));
  $('clear').disabled=!worn.size;
}
function render() {
  const free=mode==='free';
  $('match').setAttribute('aria-pressed',String(!free));
  $('free').setAttribute('aria-pressed',String(free));
  $('step').textContent=free?'FREE DRESS-UP':finished?'8 OF 8 COMPLETE':`ROUND ${index+1} OF ${rounds.length}`;
  $('prompt').textContent=free?'Make an outfit!':finished?'Great dressing, Pip!':phrase();
  $('speak-line').textContent=free?'Say the colour and the clothes.':finished?'Well done!':'Look, listen and say it.';
  $('dots').innerHTML=free?'':rounds.map((_,i)=>`<i class="dot${i<index||(i===index&&done)?' done':i===index?' current':''}"></i>`).join('');
  $('listen').hidden=!available||free||finished;
  $('clear').hidden=!free; $('categories').hidden=!free; $('items').hidden=finished;
  $('next').hidden=free||!done;
  $('next').textContent=finished?'Play again ↻':index===rounds.length-1?'Finish →':'Next →';
  $('closet-title').textContent=finished?'You matched all eight!':free?'Choose clothes and a colour':clothingRound()?'Choose the clothes':'Choose a colour';
  $('instructions').textContent=finished?'Try again or make your own outfit.':free?'Tap a colour to put it on. Tap it again to take it off.':clothingRound()?'Same colour, different clothes. Tap the right item.':'Same clothes, different colours. Tap the right colour.';
  draw(); states();
}
function start(nextMode) {
  if(available) window.speechSynthesis.cancel();
  mode=nextMode;index=0;selected=rounds[0][0];done=false;finished=false;queuedMotion=null;worn.clear();
  $('categories').innerHTML=Object.entries(labels).map(([id,label])=>`<button type="button" data-item="${id}">${label}</button>`).join('');
  tiles();sayFeedback();render();
}
function choose(item,colour) {
  if(done||finished)return;
  if(mode==='free'){
    if(worn.get(item)===colour){worn.delete(item);sayFeedback(`You took off the ${colour} ${item}.`);}
    else{equip(item,colour);queuedMotion=item;sayFeedback(`${colour[0].toUpperCase()+colour.slice(1)} ${item}!`,'good');}
    draw();states();return;
  }
  const [targetItem,targetColour]=rounds[index];
  if(item!==targetItem||colour!==targetColour){
    const clothesPhrase={shoes:'Those are shoes',trousers:'Those are trousers',dress:'That’s a dress','T-shirt':'That’s a T-shirt'};
    sayFeedback(clothingRound()?`${clothesPhrase[item]}. Try another item!`:`That’s ${colour}. Try another colour!`,'try');
    return;
  }
  equip(item,colour);queuedMotion=item;done=true;sayFeedback(`Yes! ${colour[0].toUpperCase()+colour.slice(1)} ${item}.`,'good');render();$('next').focus();
}
$('items').addEventListener('click',e=>{const b=e.target.closest('button[data-item][data-colour]');if(b)choose(b.dataset.item,b.dataset.colour);});
$('categories').addEventListener('click',e=>{const b=e.target.closest('button[data-item]');if(b){selected=b.dataset.item;tiles();sayFeedback();}});
$('match').addEventListener('click',()=>{if(mode!=='match')start('match');});
$('free').addEventListener('click',()=>{if(mode!=='free')start('free');});
$('clear').addEventListener('click',()=>{worn.clear();draw();states();sayFeedback('Choose a new outfit.');$('categories').querySelector('[aria-pressed="true"]')?.focus();});
$('listen').addEventListener('click',()=>speak(phrase()));
$('next').addEventListener('click',()=>{
  if(finished){start('match');$('items').firstElementChild?.focus();return;}
  if(!done)return;
  if(index===rounds.length-1){finished=true;sayFeedback('You dressed Pip in every colour!','good');render();return;}
  index++;selected=rounds[index][0];done=false;tiles();sayFeedback();render();$('items').firstElementChild?.focus();
});
start('match');
