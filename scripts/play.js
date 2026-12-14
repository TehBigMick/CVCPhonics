'use strict';
const byId = id => document.getElementById(id);
const game = document.body.dataset.game;
const dressing = game === 'dress-up', reading = game === 'star-hunt';
const board = byId('board'), promptButton = byId('prompt'), feedback = byId('feedback');
const settings = byId('settings'), actions = byId('actions'), sound = byId('sound');

function svg(view, body) {
  return '<svg aria-hidden="true" viewBox="'+view+'" stroke="#25335e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
}
const cloud = '<path fill="#fff" d="M46 96a26 26 0 0 1-3-52 40 40 0 0 1 77 5 24 24 0 1 1 1 47Z"/>';
const weather = {
  sunny: '<path stroke="#f59b16" stroke-width="9" d="M80 10v12m0 116v12M10 80h12m116 0h12M31 31l9 9m80 80 9 9M31 129l9-9m80-80 9-9"/><circle fill="#ffda3d" cx="80" cy="80" r="44"/><path d="M63 70v6m34-6v6M68 90q12 16 24 0" fill="none"/>',
  windy: '<path fill="none" stroke="#2888ac" stroke-width="9" d="M15 57h78a20 20 0 1 0-19-26M31 81h100a17 17 0 1 0-15-24M12 105h78a18 18 0 1 1-17 23"/><path fill="#74d899" d="M21 15q38 2 32 27Q25 51 21 15M145 145q-34 0-29-28 25-6 29 28"/>',
  rainy: cloud+'<path stroke="#3389ed" stroke-width="9" d="M44 111l-9 17m40-17-16 32m48-32-9 17m36-17-16 32"/>',
  snowy: cloud+[40,80,120].map((x,i)=>'<path stroke="#437bc1" transform="translate('+x+' '+(i===1?138:121)+')" d="M0-15v30M-13-8l26 16M-13 8l26-16"/>').join(''),
  hot: thermometer(true),
  cold: thermometer(false)
};
function thermometer(hot) {
  const colour = hot?'#ff6043':'#42beff';
  return '<path fill="white" d="M61 91V30a19 19 0 0 1 38 0v61a32 32 0 1 1-38 0Z"/><circle fill="'+colour+'" stroke="none" cx="80" cy="117" r="23"/><path stroke="'+colour+'" stroke-width="18" d="M80 117V'+(hot?30:90)+'"/>'+
    (hot?'<path stroke="#ed5423" fill="none" stroke-width="7" d="M26 94q12-12 0-28t0-28m105 56q12-12 0-28t0-28"/>':
    '<path stroke="#277ec8" stroke-width="6" d="M28 34v40M11 44l34 20M11 64l34-20M132 45v40M115 55l34 20M115 75l34-20"/>');
}
const clothes = {
  'T-shirt':['25 138 190 112','<path fill="#ff765f" d="M90 148l-56 24 15 37 20-8v39h102v-39l20 8 15-37-56-24q-30 30-60 0Z"/><path fill="#ffe452" d="M120 172l8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3Z"/>'],
  trousers:['50 208 140 106','<path fill="#5886eb" d="M63 216h114l5 86h-52l-10-47-10 47H58Z"/><path fill="none" d="M64 230h112m-91 0q0 17-22 19m92-19q0 17 22 19"/>'],
  dress:['25 137 190 158','<path fill="#ba87ee" d="M90 148l-56 24 15 37 23-8-30 73q78 23 156 0l-30-73 23 8 15-37-56-24q-30 30-60 0Z"/><path stroke="#fff" stroke-width="10" d="M76 206h88m-101 53q57 16 114 0"/><circle cx="120" cy="206" r="11" fill="#ffdf53"/>'],
  shoes:['25 277 190 60',[0,1].map(i=>'<g transform="'+(i?'translate(240 0) scale(-1 1)':'')+'"><path fill="#ffb632" d="M58 288h50l4 38H34q-3-24 24-24Z"/><path stroke="white" stroke-width="6" d="M41 319h64m-43-20 6 7m7-8 6 7"/></g>').join('')]
};
const worn = new Set();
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
  `+['trousers','T-shirt','dress','shoes'].filter(x=>worn.has(x)).map(x=>clothes[x][1]).join(''));
}

const sets = [
  ['a','big','see','it','is'],
  ['go','up','you','for','the'],
  ['not','me','here','can','in'],
  ['find','one','said','where','ran'],
  ['red','down','come','play','am']
];
const pool = reading ? sets.flat() : Object.keys(dressing ? clothes : weather);
const gestures = {sunny:'Shade your eyes.',cold:'Shiver!',hot:'Fan your face.',windy:'Sway like a tree.',rainy:'Open your umbrella.',snowy:'Catch a snowflake.'};
let free = dressing, deck = [], score = 0, target, phrase, solved, reveal;
let audioOn = !!window.speechSynthesis;
let speech;
function say(line) {
  if (!audioOn) return;
  speechSynthesis.cancel();
  speech = new SpeechSynthesisUtterance(line);
  speech.lang = 'en-GB';
  speech.rate = .82;
  speech.onerror = event => {
    if (event.target === speech && !['interrupted','canceled'].includes(event.error)) {
      audioOn = false;
      updateSound();
    }
  };
  speechSynthesis.speak(speech);
}
function updateSound() {
  sound.textContent = audioOn ? 'Sound on' : 'Sound off';
  sound.disabled = !window.speechSynthesis;
  if (!audioOn && !solved && !free) promptButton.textContent = phrase;
}
sound.onclick = () => {
  audioOn = !audioOn;
  if (!audioOn) speechSynthesis.cancel();
  updateSound();
  if (audioOn) say(phrase);
};
promptButton.onclick = () => say(phrase);
function button(parent, label, action, id) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = action;
  if (id) b.id = id;
  parent.append(b);
  return b;
}
function shuffle(items) {
  const result = items.slice();
  for(let i=result.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}
let select;
if (reading) {
  select = document.createElement('select');
  select.setAttribute('aria-label','Word group');
  select.add(new Option('All 25 words'));
  sets.forEach((list,i)=>select.add(new Option((i+1)+' · '+list.join(', '))));
  settings.append(select);
  select.onchange = start;
}
if (dressing) {
  button(settings,'Free play',()=>{free=true;start()});
  button(settings,'Listen & dress',()=>{free=false;start()});
}
function progress() {
  byId('progress').innerHTML = free ? 'Tap an item to put it on or take it off.' :
    '⭐ '+score+' / '+deck.length+' <meter max="'+deck.length+'" value="'+score+'"></meter>';
}
function start() {
  worn.clear();
  if (dressing) [...settings.children].forEach((b,i)=>b.setAttribute('aria-pressed',free === (i===0)));
  score = 0;
  deck = shuffle(reading && select.selectedIndex ? sets[select.selectedIndex-1] : pool);
  round();
}
function round() {
  progress();
  board.replaceChildren();
  actions.replaceChildren();
  feedback.textContent = '';
  solved = false;
  target = deck[score];
  if (!target) {
    solved = true;
    board.innerHTML = '<div class="finish">⭐ '+score+' out of '+score+'!</div>';
    phrase = 'Well done!';
    promptButton.textContent = phrase;
    say(phrase);
    button(actions,'Play again',start,'next');
    return;
  }
  phrase = free ? 'Dress Pip!' : dressing ? 'Put on your '+target+'.' : reading ? target : 'It’s '+target+'.';
  promptButton.textContent = free ? phrase : !audioOn ? phrase : reading ? '▶ Hear the word' : dressing ? '▶ Listen' : '▶ How’s the weather?';
  let choices = board;
  if (dressing) {
    board.innerHTML = '<div id="pip">'+monster()+'</div><div class="wardrobe"></div>';
    byId('pip').firstChild.classList.add('pip');
    choices = board.lastChild;
  }
  const options = dressing ? pool : shuffle([target,...shuffle(deck.filter(x=>x!==target)).slice(0,2)]);
  for (const word of options) {
    const b = button(choices, word, ()=>choose(word,b));
    if (dressing) b.setAttribute('aria-pressed',worn.has(word));
    if (!reading) b.insertAdjacentHTML('afterbegin', dressing ? svg(...clothes[word]) : svg('0 0 160 160',weather[word]));
  }
  if (!free) reveal = button(actions,'Show clue',()=>{promptButton.textContent=phrase;say(phrase)});
  button(actions,free?'Clear clothes':'Restart',start);
  if (!free && (score || dressing || reading || navigator.userActivation?.hasBeenActive)) say(phrase);
}
function choose(word,b) {
  if (solved) return;
  if (!free && word!==target) {
    b.classList.add('miss');
    feedback.textContent = 'Try again!';
    say(phrase);
    return;
  }
  if (dressing) {
    if (free && worn.has(word)) worn.delete(word);
    else {
      if (word==='dress') {worn.delete('T-shirt');worn.delete('trousers')}
      else if (word!=='shoes') worn.delete('dress');
      worn.add(word);
    }
    byId('pip').innerHTML = monster();
    byId('pip').firstChild.classList.add('pip');
    for (const item of board.querySelectorAll('button')) {
      item.classList.remove('miss');
      item.setAttribute('aria-pressed',worn.has(item.textContent));
    }
    if (free) {
      phrase = (worn.has(word)?'Put on':'Take off')+' your '+word+'.';
      promptButton.textContent = phrase;
      say(phrase);
      return;
    }
  }
  solved = true;
  score++;
  progress();
  reveal.remove();
  b.classList.add('right');
  promptButton.textContent = phrase;
  feedback.textContent = gestures[word] ? phrase+' '+gestures[word] : 'Well done!';
  say(gestures[word] ? feedback.textContent : phrase);
  button(actions,score===deck.length?'Finish ★':'Next →',round,'next');
}
if (reading) {
  phrase = 'Listen and find the word.';
  promptButton.textContent = phrase;
  button(actions,'Start playing',start,'next');
  board.innerHTML = '<div class="finish">⭐ ⭐ ⭐</div>';
} else start();
updateSound();
