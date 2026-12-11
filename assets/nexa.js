/* NextGen AI Technology: Nexa's orbit, her ecosystem and her agents. */
(() => {
const nav=document.getElementById('nav'),menu=document.getElementById('menu');
if(nav&&menu){
  menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
}
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
if(!document.getElementById('orbit')||!document.getElementById('ecosvg'))return;

const A=[
  {id:'nexa',name:'Nexa',lab:'Nexa',short:'Nexa',role:'Orchestrator',arc:-1,t:90,does:'Turns the architect’s mission into a plan, hands each task to the right agent and reports back in plain language: what happened, what is still open and what she would do next.',rule:'A plan before every build. One clear recommendation after every task.'},
  {id:'build',name:'Builder Agents',lab:'Builder agents',short:'Builders',role:'Build',arc:2,t:150,does:'Write and ship the software. Each one works on its own branch, so two agents never touch the same work at the same time.',rule:'Nothing stays on one machine. Every change is committed or handed over by name.'},
  {id:'test',name:'Test Agents',lab:'Test agents',short:'Testers',role:'Test',arc:4,t:128,does:'Test the real app with real data, in the same setup the architect uses. Their test sets are frozen: the questions never change to make a test pass.',rule:'Simulated data is never the proof.'},
  {id:'red',name:'Red Team Agents',lab:'Red team agents',short:'Red team',role:'Attack',arc:6,t:104,does:'Attack every result before anyone may call it done, and report the weaknesses first.',rule:'Weaknesses first, then “pass”. Never a pass without the output to show for it.'},
  {id:'qa',name:'QA and Human-Eye Gate',lab:'QA & human-eye gate',short:'QA gate',role:'Check',arc:5,t:72,does:'Checks what a person will actually see. Verified by a machine and approved by a human are kept apart, so an approval is never mistaken for proof.',rule:'Approval is not truth.'},
  {id:'doc',name:'Archivist Agents',lab:'Archivist agents',short:'Archivists',role:'Document',arc:3,t:52,does:'Write a build dossier for every major result: the goal, the choices, the proof, and what did not work and why.',rule:'Append-only. Nothing is ever overwritten.'},
  {id:'adv',name:'Advisor Agents',lab:'Advisor agents',short:'Advisors',role:'Advise',arc:6,t:20,does:'Recommend the next step and the right tool for it, and estimate the cost before any money is spent.',rule:'Honest advice, no pleasing. Estimate first.'}
];
const RULES=[['No claim without proof','Every status carries its certainty: proven, tested locally or not proven.'],['Approval is not truth','Verified by a machine and approved by a human are tracked separately.'],['Red team first','Every result is attacked before it is allowed to pass.'],['Frozen tests','The same questions every time. A test is never rewritten to pass.'],['The architect decides','Going live, spending money, anything that leaves the company: an explicit yes, every time.'],['Everything on record','A build dossier for every major result, never overwritten.']];
const ZI={missions:'Every request from the architect, with its goal and its limits.',rules:'One rulebook that every agent follows, from the first task to the last.',budget:'Every heavy step is estimated before any money is spent.',code:'The code of every project. One agent per branch, never two on the same work.',tests:'Frozen test sets, run on the real app with real data.',releases:'Nothing goes live without the architect’s explicit yes.',dossiers:'A build dossier for every major result: what worked, what did not, and why.',handoffs:'When one agent hands work to the next, the handover is written down and checked, never just trusted.'};
const N=[['architect','arch','Architect','The architect',0,'Sets the vision and the missions, and decides what goes live, what is spent and what leaves the company.'],['nexa','nexa','Nexa','Nexa',0,A[0].does],['builders','agent','Builders','Builder agents',60,A[1].does],['testers','agent','Testers','Test agents',330,A[2].does],['red','agent','Red team','Red team agents',15,A[3].does],['qa','agent','QA gate','QA & human-eye gate',292,A[4].does],['archivists','agent','Archivists','Archivist agents',245,A[5].does],['advisors','agent','Advisors','Advisor agents',205,A[6].does],['missions','zone','Missions','Missions',150,ZI.missions],['rules','zone','Rules','Rules',185,ZI.rules],['budget','zone','Budget','Budget',222,ZI.budget],['handoffs','zone','Handoffs','Handoffs',258,ZI.handoffs],['dossiers','zone','Dossiers','Dossiers',292,ZI.dossiers],['releases','zone','Releases','Releases',326,ZI.releases],['tests','zone','Tests','Tests',0,ZI.tests],['code','zone','Code','Code',36,ZI.code]].map(([id,k,s,l,a,i])=>({id,k,s,l,a,i}));
const AG={nexa:'nexa',builders:'build',testers:'test',red:'red',qa:'qa',archivists:'doc',advisors:'adv'};
const E=[['architect','nexa'],['architect','missions'],['nexa','missions'],['nexa','rules'],['nexa','handoffs'],['nexa','builders'],['nexa','testers'],['nexa','red'],['nexa','qa'],['nexa','archivists'],['nexa','advisors'],['advisors','budget'],['builders','code'],['red','code'],['red','tests'],['testers','tests'],['qa','releases'],['archivists','dossiers']];
const M=[['architect','missions','The architect sets a mission.'],['missions','nexa','Nexa picks it up and makes a plan.'],['nexa','advisors','The advisors propose the best route and estimate the cost.'],['advisors','budget','Nothing is spent until the estimate is clear.'],['nexa','builders','Builder agents get the work, one per branch.'],['builders','code','The code is written and committed.'],['nexa','handoffs','Every handover between agents is written down and checked.'],['nexa','testers','Test agents run the frozen test set on the real app.'],['testers','tests','Same questions as last time. No test is rewritten to pass.'],['nexa','red','The red team attacks the result.'],['red','code','Weaknesses go back to the code and get fixed.'],['nexa','qa','The QA gate checks what a person will actually see.'],['nexa','architect','Nexa reports what happened, what is open and what she advises.'],['architect','nexa','The architect says yes.'],['nexa','qa','Nexa opens the gate.'],['qa','releases','It goes live, and only then.'],['nexa','archivists','The archivists document the result.'],['archivists','dossiers','A build dossier goes on record, never overwritten.']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const arcR=(i,R)=>R*(0.30+0.70*i/6);
const DASH=['30 8 54 8','18 8 38 8 28','52 6 38','24 5 34 5 28','44 6 46','16 5 50 5 22','36 5 26 5 26'];
let sel='nexa',geo=null,heroLive=true,ecoLive=false;

function glyph(a){
  let s='<svg class="glyph" viewBox="0 0 56 30" aria-hidden="true">';
  for(let i=0;i<7;i++){const r=arcR(i,26);s+=`<path d="M${28-r} 29A${r} ${r} 0 0 1 ${28+r} 29" fill="none" stroke="currentColor" stroke-width="1.6"/>`}
  if(a.arc<0)s+='<circle cx="28" cy="29" r="6" fill="#C40000"/>';
  else{const r=arcR(a.arc,26),t=a.t*Math.PI/180;s+=`<circle cx="${(28+r*Math.cos(t)).toFixed(1)}" cy="${(29-r*Math.sin(t)).toFixed(1)}" r="4" fill="#C40000"/>`}
  return s+'</svg>';
}

/* agents roster */
const list=document.getElementById('list'),detail=document.getElementById('detail');
list.innerHTML=A.map(a=>`<li><button class="agent" type="button" data-id="${a.id}" aria-pressed="false">${glyph(a)}<span class="an">${esc(a.name)}</span><span class="ar">${esc(a.role)}</span></button><div class="inline" hidden><p>${esc(a.does)}</p><p class="rule">${esc(a.rule)}</p></div></li>`).join('');
list.querySelectorAll('.agent').forEach(b=>b.addEventListener('click',()=>select(b.dataset.id)));
function select(id){
  sel=id;const a=A.find(x=>x.id===id);
  list.querySelectorAll('li').forEach(li=>{const b=li.querySelector('.agent'),on=b.dataset.id===id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);li.querySelector('.inline').hidden=!on});
  detail.innerHTML=`${glyph(a)}<h3>${esc(a.name)}</h3><p class="role">${esc(a.role)}</p><h4>What ${a.id==='nexa'?'she does':'they do'}</h4><p class="does">${esc(a.does)}</p><h4>${a.id==='nexa'?'Her':'Their'} rule</h4><p class="rule">${esc(a.rule)}</p>`;
  markHero();
}

/* hero orbit */
const fig=document.getElementById('orbit');
function drawHero(){
  const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;
  const small=W<560,cx=W/2,cy=H-6,R=Math.min(W/2-18,H-22),sw=Math.max(3.5,R*0.026),cr=Math.max(30,R*0.2),fs=Math.round(Math.min(26,Math.max(15,cr*0.42)));
  let s=`<svg viewBox="0 0 ${W} ${H}" class="${small?'sm':''}" role="img" aria-label="Nexa at the centre of her six agents">`;
  for(let i=0;i<7;i++){const r=arcR(i,R);s+=`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}" pathLength="100" fill="none" stroke="#fff" stroke-opacity="${(0.5+i*0.07).toFixed(2)}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${DASH[i]}"/>`}
  s+=`<circle id="pulse" cx="${cx}" cy="${cy}" r="${cr}" fill="none" stroke="#fff" stroke-width="2" stroke-opacity="0"/>`;
  s+=`<g class="node" data-id="nexa" tabindex="0" role="button" aria-label="Nexa"><circle class="ring" cx="${cx}" cy="${cy}" r="${cr+8}" fill="none" stroke="#fff" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${cr}" fill="#fff"/><text class="core" x="${cx}" y="${cy-cr*0.38}" text-anchor="middle" font-size="${fs}">Nexa</text></g>`;
  for(const a of A)if(a.arc>=0)s+=`<g class="node" data-id="${a.id}" tabindex="0" role="button" aria-label="${esc(a.name)}"><circle class="ring" r="${small?13:17}" fill="none" stroke="#fff" stroke-width="2"/><circle r="${small?7:9}" fill="#fff"/><text class="lbl">${esc(small?a.short:a.lab)}</text></g>`;
  fig.innerHTML=s+'</svg>';
  geo={W,cx,cy,R,cr,small,nodes:[...fig.querySelectorAll('g.node')].filter(g=>g.dataset.id!=='nexa'),pulse:fig.querySelector('#pulse')};
  fig.querySelectorAll('g.node').forEach(g=>{
    const go=()=>{select(g.dataset.id);document.getElementById('agents').scrollIntoView({behavior:reduce?'auto':'smooth'})};
    g.addEventListener('click',go);
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  });
  placeHero(performance.now());markHero();
}
function placeHero(t){
  if(!geo)return;const {W,cx,cy,R,small}=geo,off=small?13:17,cw=small?7.6:9;
  geo.nodes.forEach((g,k)=>{
    const a=A.find(x=>x.id===g.dataset.id),r=arcR(a.arc,R),th=(a.t+(reduce?0:4*Math.sin(t/2600+k*1.7)))*Math.PI/180;
    const x=cx+r*Math.cos(th),y=cy-r*Math.sin(th);
    g.querySelectorAll('circle').forEach(c=>{c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1))});
    const tx=g.querySelector('text'),tw=tx.textContent.length*cw;
    let right=a.t<90;if(right&&x+off+tw>W-6)right=false;if(!right&&x-off-tw<6)right=true;
    tx.setAttribute('x',(right?x+off:x-off).toFixed(1));tx.setAttribute('y',(y+5).toFixed(1));tx.setAttribute('text-anchor',right?'start':'end');
  });
  if(!reduce&&geo.pulse){const p=(t%3200)/3200;geo.pulse.setAttribute('r',(geo.cr+p*R*0.28).toFixed(1));geo.pulse.setAttribute('stroke-opacity',((1-p)*0.7).toFixed(2))}
}
function markHero(){fig.querySelectorAll('g.node').forEach(g=>g.classList.toggle('sel',g.dataset.id===sel))}

/* ecosystem */
const ebox=document.getElementById('ecosvg'),stepsEl=document.getElementById('steps'),nowtxt=document.getElementById('nowtxt'),nowcount=document.getElementById('nowcount'),playBtn=document.getElementById('play');
stepsEl.innerHTML=M.map((m,i)=>`<li><button type="button" data-k="${i}">${esc(m[2])}</button></li>`).join('');
const stepLis=[...stepsEl.children];
let P={},EL=[],PK=[],tok=null,epulse=null,step=0,stepT=performance.now(),playing=!reduce,picked='nexa';
const DUR=2100,MOVE=1100;
function ecoDraw(){
  const W=ebox.clientWidth,H=ebox.clientHeight;if(!W||!H)return;
  const small=W<560,fs=small?12:14,ph=small?28:34,cw=small?7.4:8.6,pad=small?18:28,nr=small?30:40;
  const top=ph/2+12,yTop=top+ph/2+10,yBot=H-ph/2-10,ry=(yBot-yTop)/1.75,cy=yBot-ry,cx=W/2;
  const rx=W/2-(small?44:92),rxA=small?W*0.21:Math.min(W*0.23,200),ryA=ry*0.56;
  P={};
  for(const n of N){let x=cx,y=cy;
    if(n.k==='arch')y=top;
    else if(n.k!=='nexa'){const t=n.a*Math.PI/180,ag=n.k==='agent';x=cx+(ag?rxA:rx)*Math.cos(t);y=cy-(ag?ryA:ry)*Math.sin(t)}
    const w=n.k==='nexa'?nr*2:n.s.length*cw+pad,h=n.k==='nexa'?nr*2:ph;
    P[n.id]={x,y,w,h,fixed:n.k==='nexa'||n.k==='arch'};
  }
  const ids=Object.keys(P);
  for(let it=0;it<80;it++){let moved=false;
    for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
      const p=P[ids[i]],q=P[ids[j]];if(p.fixed&&q.fixed)continue;
      const ox=(p.w+q.w)/2+8-Math.abs(p.x-q.x),oy=(p.h+q.h)/2+6-Math.abs(p.y-q.y);
      if(ox>0&&oy>0){moved=true;const m=(p.fixed||q.fixed)?1:0.5;
        if(ox<oy){const d=(p.x<q.x?-1:1)*ox*m;if(!p.fixed)p.x+=d;if(!q.fixed)q.x-=d}
        else{const d=(p.y<q.y?-1:1)*oy*m;if(!p.fixed)p.y+=d;if(!q.fixed)q.y-=d}}
    }
    for(const id of ids){const p=P[id];if(p.fixed)continue;p.x=Math.max(p.w/2+4,Math.min(W-p.w/2-4,p.x));p.y=Math.max(p.h/2+4,Math.min(H-p.h/2-4,p.y))}
    if(!moved)break;
  }
  const f1=v=>v.toFixed(1);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Nexa at the hub of the ecosystem she runs">`;
  s+=E.map(([a,b])=>`<line class="e" data-a="${a}" data-b="${b}" x1="${f1(P[a].x)}" y1="${f1(P[a].y)}" x2="${f1(P[b].x)}" y2="${f1(P[b].y)}"/>`).join('');
  s+=E.map(()=>'<circle class="pk" r="2.6"/>').join('');
  s+=`<circle id="epulse" cx="${f1(cx)}" cy="${f1(cy)}" r="${nr}" fill="none" stroke="#E00000" stroke-width="2"/>`;
  for(const n of N){const p=P[n.id];
    s+=`<g class="n ${n.k}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.l)}">`;
    s+=n.k==='nexa'?`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${nr}"/>`:`<rect x="${f1(p.x-p.w/2)}" y="${f1(p.y-p.h/2)}" width="${f1(p.w)}" height="${p.h}" rx="${p.h/2}"/>`;
    s+=`<text x="${f1(p.x)}" y="${f1(p.y+(n.k==='nexa'?fs+4:fs)*0.36)}" text-anchor="middle" font-size="${n.k==='nexa'?fs+4:fs}">${esc(n.s)}</text></g>`;
  }
  s+='<g id="tok"><circle r="12" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><circle r="6" fill="#fff"/></g></svg>';
  ebox.innerHTML=s;
  EL=[...ebox.querySelectorAll('line.e')];PK=[...ebox.querySelectorAll('.pk')];tok=ebox.querySelector('#tok');epulse=ebox.querySelector('#epulse');
  ebox.querySelectorAll('g.n').forEach(g=>{const f=()=>pick(g.dataset.id);g.addEventListener('click',f);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
  paintStep();pick(picked,true);ecoFrame(performance.now());
}
function paintStep(){
  const [a,b,txt]=M[step];
  EL.forEach(l=>l.classList.toggle('hot',(l.dataset.a===a&&l.dataset.b===b)||(l.dataset.a===b&&l.dataset.b===a)));
  ebox.querySelectorAll('g.n').forEach(g=>g.classList.toggle('hot',g.dataset.id===a||g.dataset.id===b));
  stepLis.forEach((li,i)=>{li.classList.toggle('now',i===step);li.classList.toggle('done',i<step)});
  nowtxt.textContent=txt;nowcount.textContent=`Step ${step+1} of ${M.length}`;
}
function setStep(k){step=k;stepT=performance.now();paintStep()}
function pick(id,quiet){
  picked=id;const n=N.find(x=>x.id===id);
  document.getElementById('ititle').textContent=n.l;document.getElementById('itext').textContent=n.i;
  ebox.querySelectorAll('g.n').forEach(g=>g.classList.toggle('picked',g.dataset.id===id));
  if(!quiet&&AG[id])select(AG[id]);
}
function ecoFrame(t){
  if(!tok)return;
  if(!reduce)E.forEach(([a,b],i)=>{const p=P[a],q=P[b],u0=(t*0.00022*(1+(i%3)*0.35)+i*0.37)%1,u=i%2?u0:1-u0;PK[i].setAttribute('cx',(p.x+(q.x-p.x)*u).toFixed(1));PK[i].setAttribute('cy',(p.y+(q.y-p.y)*u).toFixed(1))});
  if(playing&&t-stepT>DUR)setStep((step+1)%M.length);
  const [a,b]=M[step],p=P[a],q=P[b],r=playing?Math.min(1,Math.max(0,(t-stepT)/MOVE)):1,e=r<.5?2*r*r:1-((2-2*r)**2)/2;
  tok.setAttribute('transform',`translate(${(p.x+(q.x-p.x)*e).toFixed(1)} ${(p.y+(q.y-p.y)*e).toFixed(1)})`);
  if(epulse&&!reduce){const f=(t%2600)/2600;epulse.setAttribute('r',(P.nexa.w/2+f*42).toFixed(1));epulse.setAttribute('stroke-opacity',((1-f)*0.8).toFixed(2))}
}
stepsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;playing=false;playBtn.textContent='Play';setStep(+b.dataset.k);ecoFrame(performance.now())});
playBtn.addEventListener('click',()=>{playing=!playing;playBtn.textContent=playing?'Pause':'Play';if(playing)stepT=performance.now()-MOVE;ecoFrame(performance.now())});
if(reduce)playBtn.textContent='Play';

document.getElementById('rules').innerHTML=RULES.map(r=>`<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('');
select('nexa');

const roH=new ResizeObserver(drawHero);roH.observe(fig);
const roE=new ResizeObserver(ecoDraw);roE.observe(ebox);
const ioH=new IntersectionObserver(es=>{heroLive=es[0].isIntersecting});ioH.observe(fig);
const ioE=new IntersectionObserver(es=>{const was=ecoLive;ecoLive=es[0].isIntersecting;if(ecoLive&&!was)stepT=performance.now()});ioE.observe(ebox);
function loop(t){if(heroLive)placeHero(t);if(ecoLive)ecoFrame(t);requestAnimationFrame(loop)}
if(!reduce)requestAnimationFrame(loop);
})();
