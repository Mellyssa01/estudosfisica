const quiz=document.querySelector('#quiz'), key='fisica-v1'
function shuffle(a){
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function fresh(){
 return {order:shuffle(questions.map((_,i)=>i)),answers:[],pos:0,roundEnd:false}
}
let state
try{state=JSON.parse(localStorage.getItem(key))}catch{}
state ||= fresh()
function render(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 const {order,answers,pos,roundEnd}=state
 const score=answers.map((a,i)=>a===questions[order[i]][3]).filter(Boolean).length
 let html='<p>'+answers.length+' de 70 respondidas · '+score+' acertos</p><progress max="70" value="'+answers.length+'"></progress><article>'
 if(roundEnd){
  const hits=answers.slice(-10).filter((a,i)=>a===questions[order[pos-10+i]][3]).length
  quiz.innerHTML=html+'<small>Rodada '+pos/10+' concluída</small><h2>'+hits+' de 10 acertos</h2>'+(pos===70?'<p>Resultado final — '+score+' de 70 ('+Math.round(score/70*100)+'%)</p>':'<button class="red" onclick="advance()">Próxima rodada →</button>')+'</article>'
  return
 }
 const id=order[pos], [topic,prompt,opts,right,comments]=questions[id], pick=answers[pos]
 html+='<small>Rodada '+(1+Math.floor(pos/10))+'/7 · Questão '+(pos%10+1)+'/10</small><p>'+topic+' · '+(id<20?'Fácil':id<45?'Média':'Difícil')+'</p><h3>'+prompt+'</h3>'
 if(pick!=null)html+='<strong>'+(pick===right?'Você acertou!':'Resposta correta — '+ 'ABCDE'[right])+ '</strong>'
 opts.forEach((o,i)=>{
  const done=pick!=null
  html+='<button class="opt '+(done?(i===right?'ok':i===pick?'bad':''):'')+'" '+(done?'disabled':'')+' onclick="answer('+i+')">'+'ABCDE'[i]+') '+o+(i===pick?' ✓ Sua escolha':'')+(done?'<span class="note">'+comments[i]+'</span>':'')+'</button>'
 })
 if(pick!=null)html+='<button class="red" onclick="advance()">'+(pos%10===9?'Ver resultado':'Próxima questão →')+'</button><button onclick="edit()">Mudar minha resposta</button>'
 quiz.innerHTML=html+'</article>'
}
function redraw(){
 render()
 quiz.scrollIntoView({block:'start'})
}
function answer(i){state.answers[state.pos]=i;redraw()}
function edit(){state.answers.pop();redraw()}
function advance(){
 if(state.roundEnd)state.roundEnd=false
 else state.roundEnd=++state.pos%10===0
 redraw()
}
document.querySelector('#reset').onclick=()=>{
 if(confirm('Apagar as respostas e sortear uma nova sequência?')){state=fresh();redraw()}
}
render()
