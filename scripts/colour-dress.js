'use strict';
function svg(view, body) {
  return '<svg aria-hidden="true" viewBox="'+view+'" stroke="#25335e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
}
const clothes = {
  'T-shirt':['25 138 190 112','<path fill="#ff765f" d="M90 148l-56 24 15 37 20-8v39h102v-39l20 8 15-37-56-24q-30 30-60 0Z"/><path fill="#ffe452" d="M120 172l8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3Z"/>'],
  trousers:['50 208 140 106','<path fill="#5886eb" d="M63 216h114l5 86h-52l-10-47-10 47H58Z"/><path fill="none" d="M64 230h112m-91 0q0 17-22 19m92-19q0 17 22 19"/>'],
  dress:['25 137 190 158','<path fill="#ba87ee" d="M90 148l-56 24 15 37 23-8-30 73q78 23 156 0l-30-73 23 8 15-37-56-24q-30 30-60 0Z"/><path stroke="#fff" stroke-width="10" d="M76 206h88m-101 53q57 16 114 0"/><circle cx="120" cy="206" r="11" fill="#ffdf53"/>'],
  shoes:['25 277 190 60',[0,1].map(i=>'<g transform="'+(i?'translate(240 0) scale(-1 1)':'')+'"><path fill="#ffb632" d="M58 288h50l4 38H34q-3-24 24-24Z"/><path stroke="white" stroke-width="6" d="M41 319h64m-43-20 6 7m7-8 6 7"/></g>').join('')]
};
const worn = new Map();
function monster() {
  return svg('0 0 240 340',`
    <ellipse cx="120" cy="326" rx="100" ry="10" fill="#25335e22" stroke="none"/>
    <path fill="#ffb946" d="M52 67Q23 50 38 9q13 28 45 26m104 32q30-17 15-58-13 28-45 26"/>
    <path fill="#54d6b1" d="M82 137Q34 145 9 216q0 28 25 16l29-30q-9 48 6 61v36q-35 18-10 24h48l13-71 13 71h48q25-6-10-24v-36q15-13 6-61l29 30q25 12 25-16-25-71-73-79Z"/>
    <path fill="#68e4be" d="M29 97Q26 26 98 29L88 9q26 0 37 18l21-19-2 22q69 3 67 67 1 59-91 59T29 97Z"/>
    <g fill="white"><circle cx="86" cy="77" r="30"/><circle cx="154" cy="77" r="30"/></g>
    <g fill="#25335e"><circle cx="92" cy="79" r="13"/><circle cx="148" cy="79" r="13"/><path d="M89 117q31 45 62 0Z"/></g>
    <path fill="white" stroke-width="2" d="M100 117l8 13 8-13m8 0 8 13 8-13"/>
    <path stroke="#ff9895" stroke-width="10" d="M53 112h13m108 0h13"/>
  `+['trousers','T-shirt','dress','shoes'].filter(x=>worn.has(x)).map(x=>piece(x,worn.get(x))).join(''));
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
function draw() { $('art').innerHTML=monster(); }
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
  mode=nextMode;index=0;selected=rounds[0][0];done=false;finished=false;worn.clear();
  $('categories').innerHTML=Object.entries(labels).map(([id,label])=>`<button type="button" data-item="${id}">${label}</button>`).join('');
  tiles();sayFeedback();render();
}
function choose(item,colour) {
  if(done||finished)return;
  if(mode==='free'){
    if(worn.get(item)===colour){worn.delete(item);sayFeedback(`You took off the ${colour} ${item}.`);}
    else{equip(item,colour);sayFeedback(`${colour[0].toUpperCase()+colour.slice(1)} ${item}!`,'good');}
    draw();states();return;
  }
  const [targetItem,targetColour]=rounds[index];
  if(item!==targetItem||colour!==targetColour){
    const clothesPhrase={shoes:'Those are shoes',trousers:'Those are trousers',dress:'That’s a dress','T-shirt':'That’s a T-shirt'};
    sayFeedback(clothingRound()?`${clothesPhrase[item]}. Try another item!`:`That’s ${colour}. Try another colour!`,'try');
    return;
  }
  equip(item,colour);done=true;sayFeedback(`Yes! ${colour[0].toUpperCase()+colour.slice(1)} ${item}.`,'good');render();$('next').focus();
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
