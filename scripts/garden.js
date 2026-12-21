'use strict';
const get = id => document.getElementById(id);
const cards = get('cards'), bins = get('bins'), next = get('next');
const hint = get('hint'), line = get('line'), sound = get('sound');
const face = '<g fill="#193954" stroke="none"><circle cx="79" cy="101" r="6"/><circle cx="121" cy="101" r="6"/></g><path d="M90 111q10 13 20 0" fill="none"/>';
const pictures = {
  bee: `<path fill="#cef4ff" d="M100 82C3 68 57-36 100 63c43-99 97 5 0 19Z"/>
    <path fill="#193954" d="M157 97l33 10-33 12Z"/>
    <ellipse cx="98" cy="109" rx="74" ry="56" fill="#ffce38"/>
    <path fill="#193954" d="M119 56q41 54 0 106l22-8q36-45 0-90Z"/>
    <path fill="none" d="M56 64 41 41m42 15-3-26"/><circle cx="41" cy="41" r="6"/><circle cx="80" cy="30" r="6"/>
    <g transform="translate(-23 0)">${face}</g>`,
  tree: `<path fill="#c28048" d="M84 86h32l6 81 23 17H55l23-17Z"/>
    <path fill="#69d381" d="M99 132C39 162-11 110 34 72Q25 33 66 37Q99-13 136 37Q177 32 169 74C215 113 152 161 99 132Z"/>
    <path stroke="#bdf58c" stroke-width="10" fill="none" d="M54 70q-1-16 17-15m15-11 9-7"/>
    <g transform="translate(0 -15)">${face}</g>`,
  leaves: [-48,48,0].map((angle,i)=>`<g transform="rotate(${angle} 100 145)">
    <path fill="${['#7fc84b','#39bc87','#b7e657'][i]}" d="M100 150Q${i===2?'18 92 100 14':'44 100 100 46'}Q${i===2?'182 92':'156 100'} 100 150Z"/>
    <path d="M100 177V78m0 48-18-21m18 9 16-20" fill="none"/></g>`).join(''),
  grass: `<path fill="#59c466" d="M29 161Q30 120 9 87q35 5 48 32L43 45q34 18 41 61Q79 53 110 19l2 88q15-51 57-60-25 41-26 75 16-33 48-35-21 26-20 74Z"/>
    <path fill="#a6df45" d="M47 163q-4-23-15-43 35 5 46 29l18-62 15 63q13-29 49-33l-15 46Z"/>`,
  flower: `<path fill="#58c777" d="M100 180Q42 183 38 137q43-1 62 43V85v95q12-56 61-51-4 53-61 51Z"/>
    ${Array.from({length:8},(_,i)=>`<ellipse transform="rotate(${45*i} 100 76)" cx="100" cy="42" rx="23" ry="33" fill="#ff8cb0"/>`).join('')}
    <circle cx="100" cy="76" r="38" fill="#ffda49"/><g transform="translate(20 -9) scale(.8)">${face}</g>`,
  frog: `<g fill="#79d552"><ellipse cx="100" cy="128" rx="60" ry="49"/>
    <ellipse cx="46" cy="144" rx="32" ry="29"/><ellipse cx="154" cy="144" rx="32" ry="29"/>
    <ellipse cx="100" cy="88" rx="74" ry="49"/></g>
    ${[62,138].map(x=>`<circle cx="${x}" cy="60" r="32" fill="#79d552"/><circle cx="${x}" cy="60" r="22" fill="white"/><circle cx="${x}" cy="63" r="10" fill="#193954"/>`).join('')}
    <path d="M64 99q36 40 72 0" fill="#ff97a3"/><path fill="#d8fa89" d="M70 134q30 9 60 0l9 35H61Z"/>
    <path stroke="#79d552" stroke-width="11" d="M50 168h28m44 0h28"/>`
};
function picture(word,size) {
  const transform = size==='small' ? 'translate(55 55) scale(.45)' : '';
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><g transform="${transform}" stroke="#193954" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${pictures[word]}</g></svg>`;
}
let audioOn = !!window.speechSynthesis;
function updateAudio() {
  sound.textContent = audioOn ? 'Sound on' : 'Sound off';
  sound.disabled = !window.speechSynthesis;
}
function say(text) {
  if (!audioOn) return;
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = 'en-GB';
  voice.rate = .82;
  voice.onerror = e => {
    if (!['canceled','interrupted','not-allowed'].includes(e.error)) {
      audioOn = false;
      updateAudio();
    }
  };
  speechSynthesis.speak(voice);
}
sound.onclick = () => {
  audioOn = !audioOn;
  if (!audioOn) speechSynthesis.cancel();
  else say(line.textContent);
  updateAudio();
};
get('listen').onclick = () => say(line.textContent);
let words, index, score, selected, drag;
function progress() {
  get('count').textContent = score+' / 12';
  get('trail').innerHTML = '<b class="full"></b>'.repeat(score)+'<b></b>'.repeat(12-score);
}
function start() {
  words = Object.keys(pictures);
  for (let i=words.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [words[i],words[j]] = [words[j],words[i]];
  }
  index = score = 0;
  progress();
  round();
}
function round() {
  clearDrag();
  cards.replaceChildren();
  selected = null;
  const word = words[index];
  cards.classList.toggle('finish',!word);
  bins.hidden = !word;
  next.hidden = !!word;
  next.textContent = word ? (index===5?'Finish ★':'Next pair →') : 'Play again';
  get('reset').hidden = !word;
  if (!word) {
    line.textContent = 'Well done! You sorted all 12 pictures.';
    hint.textContent = 'Tap a picture to hear its name.';
    for (const name of words) {
      const tile = document.createElement('button');
      tile.innerHTML = picture(name,'big');
      tile.setAttribute('aria-label', name);
      tile.onclick = () => { line.textContent = name; say(name); };
      cards.append(tile);
    }
  } else {
    line.textContent = word;
    hint.textContent = 'Drag a picture or tap it, then choose a basket.';
    const sizes = Math.random()<.5 ? ['small','big'] : ['big','small'];
    for (const size of sizes) {
      const tile = document.createElement('button');
      tile.dataset.size = size;
      tile.setAttribute('aria-label', size+' '+word);
      tile.setAttribute('aria-pressed','false');
      tile.innerHTML = picture(word,size);
      tile.onclick = () => choose(tile);
      tile.onpointerdown = e => beginDrag(e,tile);
      cards.append(tile);
    }
  }
  if (navigator.userActivation?.hasBeenActive) say(line.textContent);
}
function choose(tile) {
  if (tile.disabled) return;
  if (selected) selected.setAttribute('aria-pressed','false');
  selected = tile;
  tile.setAttribute('aria-pressed','true');
  hint.textContent = 'Which basket?';
}
function sort(bin) {
  if (!next.hidden) return;
  if (!selected) {
    hint.textContent = 'Tap a picture first.';
    return;
  }
  const size = bin.dataset.bin;
  if (size!==selected.dataset.size) {
    hint.textContent = 'Look again. Try the other basket.';
    say('Try again.');
    return;
  }
  const word = words[index], plural = word==='leaves';
  const verb = plural ? 'are' : 'is';
  line.textContent = 'The '+word+' '+verb+(size==='big'?' big.':"n’t big. "+(plural?'They’re':'It’s')+' small.');
  say(line.textContent);
  selected.disabled = true;
  selected.classList.add('done');
  selected.setAttribute('aria-pressed','false');
  selected = null;
  score++;
  progress();
  const remaining = cards.querySelector('button:enabled');
  if (remaining) choose(remaining);
  else next.hidden = false;
  hint.textContent = remaining ? 'Say it together. Now sort the other picture.' : 'Well done! Say it together.';
}
for (const bin of bins.children) bin.onclick = () => sort(bin);
function clearDrag() {
  if (!drag) return;
  drag.ghost.remove();
  drag.bin?.classList.remove('over');
  drag = null;
}
function beginDrag(e,tile) {
  if (drag || tile.disabled || e.button!==0) return;
  choose(tile);
  tile.setPointerCapture(e.pointerId);
  const ghost = document.createElement('div');
  ghost.className = 'ghost';
  ghost.innerHTML = tile.innerHTML;
  drag = {ghost,id:e.pointerId};
}
document.addEventListener('pointermove',e=>{
  if (drag?.id!==e.pointerId) return;
  const {ghost} = drag;
  if (!ghost.isConnected) document.body.append(ghost);
  ghost.style.left = e.clientX+'px';
  ghost.style.top = e.clientY+'px';
  drag.bin?.classList.remove('over');
  drag.bin = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-bin]');
  drag.bin?.classList.add('over');
});
document.addEventListener('pointerup',e=>{
  if (drag?.id!==e.pointerId) return;
  const bin = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-bin]');
  clearDrag();
  if (bin) sort(bin);
});
document.addEventListener('pointercancel',clearDrag);
next.onclick = () => ++index>=words.length+1 ? start() : round();
get('reset').onclick = start;
updateAudio();
start();
