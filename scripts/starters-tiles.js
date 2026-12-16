(() => {
  'use strict';
  const pictures = [
    ['fish','🐟','An animal with fins in water'], ['kite','🪁','A diamond on a string in the sky'],
    ['apple','🍎','A round red fruit with a stem'], ['pencil','✏️','A pointed yellow tool for writing'],
    ['guitar','🎸','A musical instrument with six strings'], ['rabbit','🐇','An animal with long ears and a short tail'],
    ['flower','🌻','A plant with a yellow head and petals'], ['banana','🍌','A long, curved yellow fruit'],
    ['elephant','🐘','A large grey animal with a trunk'], ['train','🚆','A long vehicle that runs on rails'],
    ['carrot','🥕','An orange vegetable with green leaves'], ['robot','🤖','A machine with a face and an antenna'],
    ['sock','🧦','A knitted item worn inside a shoe'], ['boat','⛵','A vehicle with a sail on the water'],
    ['clock','🕒','A round object with hands that tells the time']
  ];
  const passages = [
    {title:'A day at the zoo', lines:[
      ['The first animals we see are very tall. Their long necks help them eat leaves. They are ', 'giraffes', '.'],
      ['Next, we see some monkeys in the ', 'trees', '. They jump from branch to branch.'],
      ['At noon we sit down and eat our ', 'lunch', '. I have a sandwich and an apple.'],
      ['My sister is thirsty. She drinks some ', 'water', '.'],
      ['Before we go home, Dad uses his camera to take a ', 'photo', ' of us.']
    ],extra:['windows','pencil','milk','breakfast']},
    {title:'At the beach', lines:[
      ['The sun is very bright today. I put on a ', 'hat', ' to keep the sun off my head.'],
      ['We dig and make a castle in the ', 'sand', '.'],
      ['We see a big ', 'boat', ' on the sea. It has a white sail.'],
      ['My feet are hot. I take off my ', 'shoes', ' and put my feet in the sea.'],
      ['After our swim, we eat two ', 'bananas', '. The fruit is yellow.']
    ],extra:['trees','shirt','train','carrots']},
    {title:'Our classroom', lines:[
      ['Our teacher reads a story from a big ', 'book', '.'],
      ['Then we write our names with our ', 'pencils', '.'],
      ['There are pictures on the ', 'wall', ', next to the door.'],
      ['We sit on ', 'chairs', ' at our desks.'],
      ['At the end of the day we put our things in our ', 'bags', ' and take them home.']
    ],extra:['shoes','window','rulers','phone']}
  ];
  const $ = id => document.getElementById(id);
  const ui = Object.fromEntries(['count','stars','progress','task','instruction','clue','slots','bank','undo','check','next','feedback','summary'].map(id=>[id,$(id)]));
  const modes = [...document.querySelectorAll('[data-mode]')];
  const shuffle = a => {a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const make = (tag,text,cls) => {const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
  const button = (label,cls,fn) => {const b=make('button',label,cls);b.type='button';b.addEventListener('click',fn);return b;};
  const scramble = word => {let a=shuffle([...word]);if(a.join('')===word){const j=a.findIndex(c=>c!==a[0]);[a[0],a[j]]=[a[j],a[0]];}return a;};
  let mode, deck, i, score, choice, tried, solved, review, lastPics=[], lastPassage;
  const current = () => deck[i];
  function start(value,focus=true){
    mode=value;i=0;score=0;review=[];deck=[];
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    if(mode!=='gaps'){
      const count=mode==='letters'?8:5;
      const drawn=shuffle(pictures.filter(p=>!lastPics.includes(p[0]))).slice(0,count);
      if(drawn.length<count)drawn.push(...shuffle(pictures.filter(p=>lastPics.includes(p[0]))).slice(0,count-drawn.length));
      lastPics=drawn.map(p=>p[0]);
      for(const [answer,icon,description] of drawn)deck.push({type:'letters',answer,icon,description,tiles:scramble(answer)});
    }
    if(mode!=='letters'){
      const set=shuffle(passages.filter(s=>s.title!==lastPassage))[0];lastPassage=set.title;
      const words=shuffle([...set.lines.map(l=>l[1]),...set.extra]);
      set.lines.forEach((line,n)=>deck.push({type:'gaps',answer:line[1],set,n,tiles:words}));
    }
    show(focus);
  }
  function say(msg,cls=''){ui.feedback.textContent=msg;ui.feedback.className=cls;}
  function renderClue(){
    ui.clue.replaceChildren();
    const q=current();
    if(q.type==='letters'){
      const pic=make('div',q.icon,'picture');pic.setAttribute('role','img');pic.setAttribute('aria-label',q.description);ui.clue.append(pic);
    }else{
      const text=make('div','','passage');
      text.append(make('strong',q.set.title));
      q.set.lines.forEach(([before,answer,after],n)=>{
        const line=make('p',before);
        if(n<q.n)line.append(document.createTextNode(answer));
        else if(n===q.n){
          const gap=make('span',solved?answer:choice.length?q.tiles[choice[0]]:'_____','gap');
          if(!solved&&!choice.length)gap.setAttribute('aria-label','current blank');
          line.append(gap);
        }else{
          const gap=make('span','_____','future');gap.setAttribute('aria-label','later blank');line.append(gap);
        }
        line.append(document.createTextNode(after));text.append(line);
      });
      ui.clue.append(text);
    }
  }
  function show(focus=true){
    choice=[];tried=false;solved=false;
    ui.summary.hidden=true;ui.summary.replaceChildren();
    ui.count.textContent='Question '+(i+1)+' of '+deck.length;
    ui.stars.textContent='★ '+score+' first try';ui.progress.max=deck.length;ui.progress.value=i;
    ui.task.textContent=current().type==='letters'?'Build the picture word':'Read and fill the gap';
    ui.instruction.textContent=current().type==='letters'?'Look at the picture. Tap the letters in order.':'Read the text. Choose the word that fits the highlighted gap.';
    ui.slots.hidden=current().type!=='letters';ui.bank.hidden=false;ui.undo.hidden=false;ui.check.hidden=false;ui.next.hidden=true;
    say('');draw();if(focus)ui.task.focus();
  }
  function draw(focusIndex){
    const q=current(), letter=q.type==='letters';
    renderClue();ui.slots.replaceChildren();ui.bank.replaceChildren();
    if(letter)[...q.answer].forEach((_,n)=>{
      const filled=choice[n]!==undefined;
      const slot=filled?button(q.tiles[choice[n]],'slot filled',()=>{const removed=choice[n];choice.splice(n,1);say('');draw(removed);}):make('span','·','slot');
      slot.setAttribute('aria-label',filled?(solved?'Letter ':'Remove letter ')+q.tiles[choice[n]]:'Empty letter space '+(n+1));
      if(filled)slot.disabled=solved;
      ui.slots.append(slot);
    });
    const used=q.type==='gaps'?q.set.lines.slice(0,q.n).map(x=>x[1]):[];
    q.tiles.forEach((label,n)=>{
      if(used.includes(label))return;
      const tile=button(label,'tile',()=>{
        if(letter)choice.push(n);else choice=[n];
        say('');draw(letter?undefined:n);
        if(letter){const next=ui.bank.querySelector('button:enabled');(next||ui.check).focus();}
      });
      tile.dataset.tile=String(n);
      tile.disabled=solved||(letter&&(choice.includes(n)||choice.length>=q.answer.length));
      if(!letter)tile.setAttribute('aria-pressed',String(choice.includes(n)));
      ui.bank.append(tile);
    });
    ui.undo.disabled=!choice.length||solved;
    ui.check.disabled=solved||choice.length!==(letter?q.answer.length:1);
    if(focusIndex!==undefined)ui.bank.querySelector('[data-tile="'+focusIndex+'"]:enabled')?.focus();
  }
  function finish(){
    ui.count.textContent='Practice complete';ui.progress.value=deck.length;
    ui.task.textContent='Round complete!';ui.instruction.textContent='You found all '+deck.length+' answers. '+score+' were right on the first try.';
    ui.clue.replaceChildren();ui.slots.hidden=true;ui.bank.hidden=true;ui.undo.hidden=true;ui.check.hidden=true;ui.next.hidden=true;say('');
    ui.summary.hidden=false;
    if(review.length){
      ui.summary.append(make('h3','Try these again aloud'));
      const list=make('ul','','results');review.forEach(s=>list.append(make('li',s)));ui.summary.append(list);
    }
    ui.summary.append(button('Play again','primary',()=>start(mode)));ui.task.focus();
  }
  ui.undo.addEventListener('click',()=>{const removed=choice.pop();say('');draw(removed);});
  ui.check.addEventListener('click',()=>{
    const q=current(), letter=q.type==='letters', attempt=choice.map(n=>q.tiles[n]).join('');
    if(attempt!==q.answer){
      if(!tried){const line=!letter?q.set.lines[q.n]:null;review.push(letter?q.answer:line.join(''));}
      tried=true;say(letter?'Not quite. Tap a letter to move it, then try again.':'Not quite. Read the words around the gap and try another tile.','retry');return;
    }
    solved=true;if(!tried)score++;
    ui.stars.textContent='★ '+score+' first try';ui.progress.value=i+1;draw();
    say(letter?'Correct! Read it aloud: '+q.answer+'.':'Correct! Read the whole sentence aloud.','good');
    ui.check.hidden=true;ui.undo.hidden=true;ui.next.hidden=false;
    ui.next.textContent=i===deck.length-1?'See my result →':'Next question →';ui.next.focus();
  });
  ui.next.addEventListener('click',()=>{i++;if(i===deck.length)finish();else show();});
  modes.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.mode!==mode)start(b.dataset.mode);}));
  start('mixed',false);
})();
