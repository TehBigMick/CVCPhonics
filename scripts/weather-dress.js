'use strict';

const $ = id => document.getElementById(id);
const slots = {head:'Head', top:'Tops', legs:'Bottoms', feet:'Feet', gear:'Extras'};
const categoryHints = {
  head:'Hats and things to wear on your head.',
  top:'Shirts, jumpers and jackets.',
  legs:'Shorts and trousers.',
  feet:'Shoes and boots.',
  gear:'Things to wear or carry.'
};
const outline = '#243257';
const line = (d, stroke=outline, width=3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const circle = (cx,cy,r,fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const ellipse = (cx,cy,rx,ry,fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const rect = (x,y,w,h,r,fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const pair = shape => shape + `<g transform="translate(360 0) scale(-1 1)">${shape}</g>`;
const neck = 'M149 165Q180 185 211 165';
const zip = line('M180 182v73','#fff2c4',4)+rect(176,189,8,12,2,'#fff2c4');
function shirt(color, trim, long=false, end=251) {
  return path(`${neck}Q236 169 250 187L${long?'276 218Q269 234 253 234L229 207':'260 199L237 218L226 207'}L233 ${end}Q180 ${end+10} 127 ${end}L134 207L${long?'107 234Q91 235 84 218L110 187':'123 218L100 199L110 187'}Q124 170 149 165Z`,color)
    +line('M149 165Q180 191 211 165',trim,5)+line(`M135 ${end-5}q45 8 90 0`,trim,3);
}
function pants(color, trim, hem, detail='') {
  return path(`M130 238Q180 245 230 238L235 ${hem}Q212 ${hem+6} 187 ${hem}L180 269L173 ${hem}Q148 ${hem+6} 125 ${hem}Z`,color)
    +line('M134 245q46 7 92 0',trim,4)+line('M147 249q-2 10-13 11m79-11q2 10 13 11',trim,3)+detail;
}
function boot(color, trim, top, winter=false) {
  return pair(path(`M128 ${top}H170V320H98Q96 303 112 300L128 296Z`,color)
    +rect(98,314,73,9,4,trim)
    +(winter?rect(126,top,46,13,5,'#fff1d8'):line(`M134 ${top+8}h30m-18 17h15`,trim,4)));
}
function shoe(color,trim,open=false) {
  return pair(path('M130 293Q145 302 166 294L171 319H98Q96 305 114 301Z',open?'#7bdfb5':color)
    +rect(98,314,73,9,4,trim)
    +(open?path('M108 304l17-7 12 17h-17zm33-5l13 0 7 15h-14Z',color):line('M134 301l12 2m-15 4 12 2','#fff8e6',3)));
}
const items = {
  cap:['Cap','head','106 48 159 88',path('M111 107Q109 58 167 57q49-4 66 40l23 10q8 11-11 13l-57-12q-23-8-77-1Z','#ff845f')+line('M122 95q58-10 111 2m-63-38q20 13 25 36','#a03d33',3)],
  sunhat:['Sun hat','head','91 49 181 83',path('M125 95l10-31q4-12 44-12 36 0 43 12l10 31Z','#ffd17c')+path('M126 85q54 9 100 0l6 13H124Z','#8950bc')+ellipse(179,103,84,17,'#ffe294')+line('M118 103q62 12 124 0','#cc8a42',3)],
  beanie:['Woolly hat','head','106 31 148 91',circle(179,48,13,'#fff0c5')+path('M113 100q0-44 66-44t66 44Z','#9273e8')+rect(111,92,137,19,7,'#7656bd')+line('M151 62q-9 10-11 27m65-27q9 10 11 27','#c2acf8',4)],
  earmuffs:['Earmuffs','head','93 51 174 103',line('M109 116Q109 57 180 57t71 59','#773b88',10)+rect(97,105,24,39,11,'#ffb0dd')+rect(239,105,24,39,11,'#ffb0dd')],
  headband:['Headband','head','106 70 150 56',path('M108 104Q180 78 252 104l-4 14q-68-22-136 0Z','#f46f99')+line('M122 108q55-14 112 0','#ffdded',4)],
  tshirt:['T-shirt','top','96 155 168 115',shirt('#ff8273','#ffe8cb')+path('M179 196l6 10 11 2-8 8 2 11-11-6-10 6 1-11-8-8 12-2Z','#ffe873')],
  tank:['Vest top','top','124 155 112 113',path('M140 166h19q2 20 21 20t21-20h19q-4 30 9 42l4 44q-53 11-106 0l4-44q13-12 9-42Z','#37c7c9')+line('M135 238q45 10 90 0','#d3ffed',8)],
  jumper:['Jumper','top','80 155 200 114',shirt('#986fe2','#e1d3ff',true)+line('M138 207q42 9 84 0m-86 11q44 9 88 0','#e1d3ff',5)],
  windbreaker:['Windbreaker','top','80 154 200 115',shirt('#f37692','#ffdcec',true)+zip+line('M140 228l26 7m54-7-26 7','#7a2c65',3)],
  raincoat:['Raincoat','top','80 150 200 125',shirt('#ffcf50','#fff0ad',true,259)+zip+rect(145,223,20,19,4,'#ffae43')+rect(195,223,20,19,4,'#ffae43')],
  parka:['Winter coat','top','80 151 200 125',shirt('#668be4','#f2e5ce',true,259)+line('M145 165q35 24 70 0','#fff0d9',10)+line('M145 218h70m-73 16h76','#adc4ff',4)+zip],
  shorts:['Shorts','legs','120 229 120 64',pants('#f6a342','#fff1bb',284)],
  jeans:['Jeans','legs','120 230 120 83',pants('#5685d7','#bcdbff',306,line('M131 299h37m24 0h37','#acc5fc',4))],
  leggings:['Leggings','legs','120 230 120 83',pants('#a986df','#e6ceff',307,line('M139 263v36m82-36v36','#d9bcef',3))],
  rainpants:['Waterproof trousers','legs','120 230 120 83',pants('#599b95','#beffea',308,line('M133 296h31m32 0h31','#f2fdbb',7))],
  snowpants:['Snow trousers','legs','120 230 120 83',pants('#7869bd','#e7d8ff',308,line('M131 285h34m30 0h34','#b1a3e6',6))],
  sandals:['Sandals','feet','91 283 177 45',shoe('#f68e71','#e1a355',true)],
  trainers:['Trainers','feet','91 283 177 45',shoe('#faf5ff','#ab93e7')],
  rainboots:['Rain boots','feet','91 267 177 61',boot('#ffc548','#a46c27',275)],
  snowboots:['Snow boots','feet','91 267 177 61',boot('#8484da','#543f8c',276,true)],
  ankleboots:['Ankle boots','feet','91 280 177 48',boot('#c28362','#764b43',289)],
  umbrella:['Umbrella','gear','181 4 175 240',line('M267 47v171q0 17 10 17 8 0 8-8','#4b4d7b',6)+path('M185 66q10-53 82-57 71 4 83 57-23-9-44 0-19-12-39 0-20-12-39 0-22-9-43 0Z','#ef7596')+path('M228 66q4-41 39-57 34 15 39 57-19-12-39 0-20-12-39 0Z','#f9b9cf')+circle(267,9,4,'#693752')],
  scarf:['Scarf','gear','129 147 105 85',path('M196 166q18 5 22 17l-13 42-19-6 7-26-12 13-16-13 20-25Z','#fa7581')+path('M141 157q42 12 77-3l8 13q-27 21-83 6Z','#ff9391')+line('M190 216l17 6m-36-25 11 9','#ffdeaf',3)],
  sunglasses:['Sunglasses','gear','110 91 140 58',line('M117 107l18 6m38 3q7-7 14 0m38-3 18-6','#3c3156',5)+rect(125,103,49,26,10,'#3f416f')+rect(186,103,49,26,10,'#3f416f')+line('M135 116l8-6m53 6 8-6','#c9bcff',3)],
  fan:['Hand fan','gear','252 147 106 99',path('M271 220l-11-21q13-35 45-46 37 9 47 37l-64 32-9 14-7-3Z','#ffa989')+line('M280 218l-2-34m4 34 24-57m-22 60 48-49m-46 49 60-33','#ad4d63',2)],
  mittens:['Mittens','gear','78 198 205 47',pair(path('M104 237q-16 7-23-4-7-9 5-23 7-10 15-1l6-6q8-1 9 6l-4 18Z','#ec8abd')+line('M103 234l-12-7','#ffdbed',3))],
  bottle:['Water bottle','gear','248 157 52 88',rect(265,161,22,12,4,'#6250af')+rect(259,171,34,65,10,'#69d6e5')+rect(260,189,32,20,3,'#ecfbff')+line('M270 196h12','#617ab5',3)]
};
const rounds = [
  {id:'rainy', needs:['top','feet','gear'], hint:'Keep dry: choose something for your body, feet and the rain above you.', tip:{top:'wear something waterproof',feet:'keep your feet dry',gear:'hold something to keep the rain off'}, accepts:{head:['cap'],top:['raincoat'],legs:['rainpants'],feet:['rainboots'],gear:['umbrella']}},
  {id:'sunny', needs:['head','gear'], hint:'Shade Pip’s face and protect Pip’s eyes.', tip:{head:'shade your face',gear:'protect your eyes from the bright sun'}, accepts:{head:['sunhat','cap'],top:['tshirt','tank'],legs:['shorts','jeans'],feet:['sandals','trainers'],gear:['sunglasses']}},
  {id:'windy', needs:['top','legs','feet'], hint:'Choose a top that blocks the wind, long bottoms and shoes that stay on.', tip:{top:'keep the wind off',legs:'cover your legs',feet:'wear closed shoes'}, accepts:{head:['headband','beanie','earmuffs'],top:['windbreaker','raincoat'],legs:['jeans','leggings','rainpants'],feet:['trainers','ankleboots'],gear:['scarf']}},
  {id:'snowy', needs:['head','top','feet','gear'], hint:'Keep Pip’s head, body, feet and hands warm in the snow.', tip:{head:'keep your head or ears warm',top:'put on a winter coat',feet:'keep your feet warm in the snow',gear:'keep your hands warm'}, accepts:{head:['beanie','earmuffs'],top:['parka'],legs:['snowpants'],feet:['snowboots'],gear:['mittens']}},
  {id:'hot', needs:['top','legs','gear'], hint:'Keep cool with a light top, shorts and something to cool down or drink.', tip:{top:'wear a light top',legs:'choose shorts',gear:'carry water or a fan'}, accepts:{head:['sunhat','cap','headband'],top:['tshirt','tank'],legs:['shorts'],feet:['sandals','trainers'],gear:['fan','bottle']}},
  {id:'cold', needs:['head','top','gear'], hint:'Warm up with something for Pip’s head, body and neck or hands.', tip:{head:'keep your head or ears warm',top:'put on a warm layer',gear:'warm your neck or hands'}, accepts:{head:['beanie','earmuffs'],top:['jumper','parka'],legs:['jeans','leggings','snowpants'],feet:['trainers','ankleboots','snowboots'],gear:['scarf','mittens']}}
];
const base = path('M147 169Q120 171 105 191L84 218Q75 232 87 241q9 5 17-3l29-27-4 41 2 44-19 4q-15 5-15 14 1 11 13 11h49q13 0 13-13l8-46 8 46q0 13 13 13h49q12 0 13-11 0-9-15-14l-19-4 2-44-4-41 29 27q8 8 17 3 12-9 3-23l-21-27q-15-20-42-22Z','#73d6a9')
  +ellipse(180,214,35,34,'#c7efaa')
  +path('M124 108q-32-8-29-39l22 10 14 18m105 11q32-8 29-39l-22 10-14 18Z','#ffc47f')
  +path('M109 126q-7-44 39-53l-4-19q18 0 34 14 13-16 30-17l-4 20q52 8 47 55-2 51-71 51t-71-51Z','#8ce3af')
  +ellipse(151,115,22,26,'#fffdf4')+ellipse(209,115,22,26,'#fffdf4')
  +circle(154,116,8,outline)+circle(206,116,8,outline)
  +ellipse(129,140,11,5,'#f9a69f')+ellipse(231,140,11,5,'#f9a69f')
  +path('M164 140q16 4 32 0-3 15-16 15t-16-15Z',outline)
  +path('M173 142h8l-4 6Z','#fffdf4');
const cloud = (x,y,s,fill='#fffaff') => `<g transform="translate(${x} ${y}) scale(${s})">${path('M4 35a14 14 0 0 1 13-22 22 22 0 0 1 42 1 13 13 0 0 1 8 25H16q-7 0-12-4Z',fill)}</g>`;
const snowflake = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">${line('M0-12v24m-10-6 20-12m-20 0 20 12m-3-15-7 5-5-5m0 18 5-5 5 5','#507ab9',2)}</g>`;
function sky(id) {
  if(id==='rainy') return cloud(18,18,1.02,'#e1e9fa')+cloud(282,81,.8,'#e1e9fa')+line('M29 70l-7 12m25-8-8 14m28-16-8 14m241 39-8 14m27-9-8 14m-287 26-8 14m25-9-7 12m275-5-8 14','#327fc3',4);
  if(id==='snowy') return cloud(18,18,1)+[ [43,74,1],[27,130,.7],[80,98,.7],[309,69,1.1],[326,120,.7],[296,162,.85] ].map(v=>snowflake(...v)).join('');
  if(id==='windy') return line('M14 66h67q20 0 17-13-3-10-14-6m-63 39h48m210-14h48q22 0 15-16-5-8-14-4m-37 60h46','#3b9a91',4)+path('M40 104q27-5 35 15-24 8-35-15zm273 34q-3-22 22-25-3 24-22 25Z','#91c86b');
  if(id==='cold') return cloud(15,35,1,'#eaf6ff')+cloud(275,65,.98,'#eaf6ff')+line('M44 110v-53m0 53a10 10 0 1 0 0 19 10 10 0 0 0 0-19m12-42h8m-8 13h8m-8 13h8','#446eaf',4);
  const x = id==='hot'?49:59, y=id==='hot'?63:62;
  return line(`M${x} ${y-36}v-10m0 82v10m-36-46h-10m82 0h10m-71-24-8-8m57 8 8-8m-57 57 8-8m41 0 8 8`,id==='hot'?'#d9753b':'#c88734',3)
    +circle(x,y,25,id==='hot'?'#ff9b49':'#ffce57')+(id==='hot'?line('M292 118q-9-11 0-22t0-22m17 44q-9-11 0-22t0-22m17 44q-9-11 0-22t0-22','#ba653d',3):cloud(269,63,.95));
}
function landscape(id) {
  const shape = '<path fill="var(--land)" d="M0 279Q83 248 185 288q80-38 175-14v71H0Z"/>';
  if(id==='rainy') return shape+'<g stroke="none">'+ellipse(51,306,39,9,'#52b9c9')+ellipse(312,320,33,8,'#52b9c9')+'</g>';
  return shape+line('M22 310q10-6 19 0m260-2q11-5 20 0',id==='snowy'?'#c2d7ee':'#75b2a1',3);
}
const wrap = (view, body) => `<svg aria-hidden="true" focusable="false" viewBox="${view}" stroke="${outline}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

let mode='match', index=0, category='top', outfit={}, solved=false, finished=false;
let available='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window, sound=available;
function speak(message) {
  if(!sound) return;
  window.speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(message);
  voice.lang='en-GB'; voice.rate=.82;
  window.speechSynthesis.speak(voice);
}
function scene() {
  const id=rounds[index].id;
  $('scene').dataset.weather=id;
  const gear=outfit.gear;
  const draw = slot => {
    const key=outfit[slot];
    return key?`<g data-worn="${key}">${items[key][3]}</g>`:'';
  };
  const backdrop='<g stroke="none">'+landscape(id)+ellipse(180,321,103,13,'#25355825')+'</g>';
  $('art').innerHTML=wrap('0 0 360 345',sky(id)+backdrop+base+draw('legs')+draw('top')+draw('feet')+draw('head')+draw('gear')+
    (gear==='umbrella'||gear==='bottle'||gear==='fan'?path('M264 220q10-8 17 0l1 7q-2 7-10 8l-8-4Z','#73d6a9'):''));
  $('prompt').textContent=finished?'You dressed Pip for every kind of weather!':`It’s ${id}!`;
  $('speak-line').textContent=finished?'Well done!':`Say: “It’s ${id}.”`;
  $('step').textContent=mode==='free'?'FREE DRESS-UP':finished?'6 OF 6 COMPLETE':`ROUND ${index+1} OF ${rounds.length}`;
  $('dots').innerHTML=mode==='free'?'':rounds.map((_,i)=>`<i class="dot${i<index||(i===index&&solved)?' done':i===index?' current':''}"></i>`).join('');
}
function updateChoices() {
  for(const button of $('categories').children) {
    button.setAttribute('aria-pressed',String(button.dataset.slot===category));
    button.classList.toggle('chosen',Boolean(outfit[button.dataset.slot]));
  }
  for(const button of $('items').children) {
    button.setAttribute('aria-pressed',String(outfit[category]===button.dataset.item));
    button.disabled=solved || finished;
  }
}
function wardrobe() {
  $('categories').innerHTML=Object.entries(slots).map(([id,label])=>`<button type="button" data-slot="${id}">${label}</button>`).join('');
  showCategory();
}
function showCategory() {
  $('category-help').textContent=categoryHints[category];
  $('items').innerHTML=Object.entries(items).filter(([,v])=>v[1]===category).map(([id,v])=>`<button type="button" class="tile" data-item="${id}">${wrap(v[2],v[3])}<span>${v[0]}</span></button>`).join('');
  updateChoices();
}
function feedback(message='', type='') {
  $('feedback').textContent=message;
  $('feedback').className=`feedback ${type}`;
}
function actions() {
  $('check').hidden=mode==='free'||solved||finished;
  $('next').hidden=mode==='match'&&!solved&&!finished;
  $('next').textContent=mode==='free'?'Change weather →':finished?'Play again ↻':index===rounds.length-1?'Finish →':'Next weather →';
  $('clear').disabled=solved||finished||!Object.keys(outfit).length;
  $('listen').hidden=!available||finished;
}
function start(nextMode, nextIndex=0) {
  mode=nextMode; index=nextIndex; outfit={}; category='top'; solved=false; finished=false;
  $('match').setAttribute('aria-pressed',String(mode==='match'));
  $('free').setAttribute('aria-pressed',String(mode==='free'));
  $('closet-title').textContent=mode==='free'?'Make your own outfit':'What should Pip wear?';
  feedback(mode==='match'?rounds[index].hint:'Try on anything, then change the weather!');
  scene(); wardrobe(); actions();
}
function checkOutfit() {
  const {needs, accepts, tip, id}=rounds[index];
  const wrong=Object.keys(outfit).find(slot=>!accepts[slot].includes(outfit[slot]));
  if(wrong) {
    category=wrong; showCategory();
    const label=items[outfit[wrong]][0].toLowerCase();
    feedback(`Try again! Swap or take off the ${label} for ${id} weather.`,'try');
    $('items').firstElementChild?.focus();
    return false;
  }
  const missing=needs.find(slot=>!outfit[slot]);
  if(missing) {
    category=missing; showCategory();
    feedback(`Pip still needs to ${tip[missing]}.`,'try');
    $('items').firstElementChild?.focus();
    return false;
  }
  solved=true; feedback(`You did it! Pip is ready. Say: “It’s ${id}!”`,'good');
  scene(); updateChoices(); actions(); $('next').focus();
  return true;
}
$('categories').addEventListener('click',event=>{
  const button=event.target.closest('button[data-slot]');
  if(button) { category=button.dataset.slot; showCategory(); }
});
$('items').addEventListener('click',event=>{
  const button=event.target.closest('button[data-item]');
  if(!button||solved||finished) return;
  const key=button.dataset.item;
  if(outfit[category]===key) delete outfit[category];
  else outfit[category]=key;
  scene(); updateChoices(); actions();
  feedback(mode==='match'?rounds[index].hint:`Say: “${outfit[category]?'Put on':'Take off'} your ${items[key][0].toLowerCase()}.”`);
});
$('check').addEventListener('click',checkOutfit);
$('clear').addEventListener('click',()=>{
  outfit={}; scene(); updateChoices(); actions(); feedback(mode==='match'?rounds[index].hint:'Choose a new outfit.');
  $('categories').querySelector('[aria-pressed="true"]')?.focus();
});
$('next').addEventListener('click',()=>{
  if(mode==='free'){ index=(index+1)%rounds.length; scene(); return; }
  if(finished){ start('match'); $('check').focus(); return; }
  if(!solved) return;
  if(index<rounds.length-1){ start('match',index+1); $('categories').querySelector('[aria-pressed="true"]')?.focus(); return; }
  finished=true; feedback('Six outfits, six kinds of weather. Great work!','good'); scene(); actions();
});
$('match').addEventListener('click',()=>{if(mode!=='match')start('match')});
$('free').addEventListener('click',()=>{if(mode!=='free')start('free',index)});
$('sound').hidden=!available; $('sound').setAttribute('aria-pressed',String(sound));
$('sound').addEventListener('click',()=>{
  sound=!sound; $('sound').textContent=sound?'Sound on':'Sound off'; $('sound').setAttribute('aria-pressed',String(sound));
  if(!sound) window.speechSynthesis.cancel();
  else speak(`It’s ${rounds[index].id}.`);
});
$('listen').addEventListener('click',()=>{if(sound)speak(`It’s ${rounds[index].id}.`)});
start('match');
