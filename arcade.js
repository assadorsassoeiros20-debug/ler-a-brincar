// Ler a brincar: arcade games bought with the app's euros (football match, monster platformer)
(function(){
const TX={
 pt:{goal:"GOLO!",time:"Fim do jogo!",win:"Ganhaste!",draw:"Empate!",lose:"Perdeste, mas jogaste bem!",kick:"Chutar",kitT:"Escolhe a cor da tua camisola:",pass:"Passar",cross:"Cruzar",skill:"Fintar",jump:"Saltar",
   us:"Leões",them:"Tubarões",coins:"Moedas",level:"Nível",flag:"Chegaste à bandeira!",back:"Voltar",start:"Toca para começar",
   slide:"Deslizar",you:"Tu",cpu:"Rival",helpD:"A Chita corre sozinha! Toca em Saltar (2 vezes para salto duplo) para passar pedras e buracos, e em Deslizar para passar por baixo dos pássaros. Apanha os cristais 💎 e passa nas setas amarelas para ir a toda a velocidade!",
   jj:{now:"⚡ Agora!",def:"Defender!",help:"Escolhe uma técnica e toca em AGORA quando a barra branca estiver no verde. Quando o rival atacar, toca em Defender com a barra no amarelo! Pontos: queda 2, raspagem 2, passagem 3, montada 4, costas 4. Uma finalização 🏆 ganha logo!",tapW:"O rival desistiu! Ganhaste!",tapL:"Tiveste de desistir...",miss:"Falhou!",blocked:"Defendeste!",
    t:{queda:"Queda",puxar:"Puxar guarda",passar:"Passar guarda",raspa:"Raspagem",costas:"Pegar costas",triang:"Triângulo",montar:"Montar",kimura:"Kimura",armlock:"Armlock",mata:"Mata-leão",fugir:"Fugir"},
    p:{pe:"Em pé",gc:"Dentro da guarda dele",gb:"Na tua guarda (por baixo)",lado:"Cem quilos",lado_b:"Rival em cem quilos",mont:"Montada",mont_b:"Rival montado",costas:"Nas costas dele",costas_b:"Rival nas tuas costas"}},
   bx:{dodge:"Esquivar",block:"Defender",jab:"Jab",hook:"Gancho",help:"Toca em Jab ou Gancho para marcar pontos. Quando aparecer ❗ o rival vai atacar: Esquivar ou Defender (mantém carregado). Os golpes grandes só se evitam a esquivar! Depois de esquivar, o próximo golpe vale o dobro, e bater enquanto ele se prepara é contra-ataque. 3 rondas.",round:"Ronda",final:"Fim do combate!",tired:"Sem energia!",dodged:"Esquivaste!",blocked:"Defendeste!",counter:"Contra-ataque!",guarded:"Ele defendeu",energy:"Energia"},
   helpF:"Arrasta o círculo para correr. Passar: passa a bola a um colega. Cruzar: bola pelo ar para a área. Fintar: passa pelo adversário. Chutar: remata à baliza de cima!",helpP:"Usa ◀ ▶ para andar e Saltar para pular. Salta em cima das bolhas e apanha as moedas!"},
 en:{goal:"GOAL!",time:"Full time!",win:"You won!",draw:"It's a draw!",lose:"You lost, but you played well!",kick:"Shoot",kitT:"Pick your shirt colour:",pass:"Pass",cross:"Cross",skill:"Dribble",jump:"Jump",
   us:"Lions",them:"Sharks",coins:"Coins",level:"Level",flag:"You reached the flag!",back:"Back",start:"Tap to start",
   slide:"Slide",you:"You",cpu:"Rival",helpD:"The cheetah runs on her own! Tap Jump (twice for a double jump) over rocks and holes, and Slide under the birds. Grab the crystals 💎 and hit the yellow arrows to go full speed!",
   jj:{now:"⚡ Now!",def:"Defend!",help:"Pick a technique and tap NOW when the white bar is in the green. When the rival attacks, tap Defend with the bar in the yellow! Points: takedown 2, sweep 2, guard pass 3, mount 4, back take 4. A submission 🏆 wins straight away!",tapW:"The rival tapped out! You win!",tapL:"You had to tap out...",miss:"Missed!",blocked:"Defended!",
    t:{queda:"Takedown",puxar:"Pull guard",passar:"Pass guard",raspa:"Sweep",costas:"Take the back",triang:"Triangle",montar:"Mount",kimura:"Kimura",armlock:"Armlock",mata:"Rear choke",fugir:"Escape"},
    p:{pe:"Standing",gc:"In his guard",gb:"In your guard (bottom)",lado:"Side control",lado_b:"Rival in side control",mont:"Mount",mont_b:"Rival on mount",costas:"On his back",costas_b:"Rival on your back"}},
   bx:{dodge:"Dodge",block:"Block",jab:"Jab",hook:"Hook",help:"Tap Jab or Hook to score points. When ❗ appears the rival is about to punch: Dodge or Block (hold it). Big punches can only be dodged! After a dodge your next punch counts double, and hitting while he winds up is a counter. 3 rounds.",round:"Round",final:"Final bell!",tired:"No energy!",dodged:"Dodged!",blocked:"Blocked!",counter:"Counter!",guarded:"He blocked",energy:"Energy"},
   helpF:"Drag the circle to run. Pass: pass to a team-mate. Cross: lift the ball into the box. Dribble: skip past a defender. Shoot: aim for the top goal!",helpP:"Use ◀ ▶ to move and Jump to jump. Stomp on the blobs and grab the coins!"}
};
const css=`#arc{position:fixed;inset:0;z-index:50;background:#0d1b2a;color:#fff;display:flex;flex-direction:column;font-family:Nunito,Andika,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
#arc .bar{display:flex;align-items:center;gap:10px;padding:max(8px,env(safe-area-inset-top)) 12px 8px;font-weight:900;font-size:20px}
#arc .bar button{background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:14px;min-width:48px;min-height:44px;font-size:22px}
#arc .bar .sc{flex:1;text-align:center}#arc .bar .tm{min-width:64px;text-align:right}
#arc .cv{flex:1;position:relative;min-height:0}#arc canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#arc .ctl{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:12px 16px max(16px,env(safe-area-inset-bottom));pointer-events:none}
#arc .ctl>*{pointer-events:auto}
#arc .pad{display:flex;gap:12px}
#arc .b{width:76px;height:76px;border-radius:50%;border:0;background:rgba(255,255,255,.28);color:#fff;font-size:30px;font-weight:900;box-shadow:0 5px 0 rgba(0,0,0,.25)}
#arc .b.big{width:96px;height:96px;font-size:18px;background:#ff7a3d}
#arc .kits{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
#arc .kt{display:block;font-weight:800;margin-top:10px}#arc #amsg .kit{width:40px;height:40px;min-height:0;margin:0;box-shadow:none;border-radius:50%;border:3px solid rgba(255,255,255,.5);padding:0}#arc #amsg .kit.on{border:4px solid #ffe14d;transform:scale(1.15)}
#arc .jjb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}#arc .b.jt{width:auto;min-width:92px;height:auto;min-height:56px;border-radius:18px;padding:6px 10px;font-size:15px;background:#2a7de1}
#arc .b.now{width:auto;padding:0 28px;border-radius:24px;background:#1fae5b;font-size:24px}#arc .b.now.def{background:#ffb000}#arc .b.big.sl{background:#2a7de1}
#arc .acts{display:grid;grid-template-columns:auto auto;gap:10px;align-items:center;justify-items:center}
#arc .b.sm{width:68px;height:68px;font-size:14px}#arc .b.pa{background:#2a7de1}#arc .b.cr{background:#9b5de5}#arc .b.fi{background:#1fae5b}
#arc .b.on{transform:translateY(4px);box-shadow:none}
#arc .joy{width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.18);position:relative;border:3px solid rgba(255,255,255,.35)}
#arc .joy i{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:rgba(255,255,255,.85)}
#arc .msg{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px;pointer-events:none}
#arc .msg b{font-size:clamp(34px,9vw,64px);text-shadow:0 4px 0 rgba(0,0,0,.35)}
#arc .msg p{font-size:20px;max-width:28ch;margin:0;background:rgba(0,0,0,.45);padding:10px 16px;border-radius:16px}
#arc .msg button{pointer-events:auto;background:#22b07d;color:#fff;border:0;border-radius:18px;font:900 22px Nunito,sans-serif;padding:14px 28px;box-shadow:0 6px 0 #127a55}`;
let root,cv,ctx,keys={},joy={x:0,y:0},raf=0,game=null,L,onEnd,dpr=1,ro=null;
const $=s=>root.querySelector(s);
function chime(f){try{const ac=window.__arcAC||(window.__arcAC=new (window.AudioContext||window.webkitAudioContext)());const n=ac.currentTime;f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=h;g.gain.setValueAtTime(.0001,n+i*.09);g.gain.exponentialRampToValueAtTime(.2,n+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,n+i*.09+.3);o.connect(g).connect(ac.destination);o.start(n+i*.09);o.stop(n+i*.09+.35)})}catch(e){}}
const kd=e=>{const k=e.key;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(k))e.preventDefault();keys[k.toLowerCase()]=true};
const ku=e=>{keys[e.key.toLowerCase()]=false};
function open(title,ctlHTML){
  if(!document.getElementById("arccss")){const st=document.createElement("style");st.id="arccss";st.textContent=css;document.head.appendChild(st)}
  root=document.createElement("div");root.id="arc";
  root.innerHTML=`<div class="bar"><button id="ax" aria-label="✕">✕</button><span class="sc" id="asc">${title}</span><span class="tm" id="atm">3:00</span></div><div class="cv"><canvas></canvas><div class="ctl">${ctlHTML}</div><div class="msg" id="amsg"></div></div>`;
  document.body.appendChild(root);document.body.style.overflow="hidden";
  cv=root.querySelector("canvas");ctx=cv.getContext("2d");
  const fit=()=>{dpr=Math.min(2,window.devicePixelRatio||1);cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr};
  ro=new ResizeObserver(fit);ro.observe(cv);fit();
  addEventListener("keydown",kd);addEventListener("keyup",ku);
  root.querySelectorAll("[data-k]").forEach(b=>{const k=b.dataset.k;
    const on=e=>{e.preventDefault();keys[k]=true;b.classList.add("on");try{b.setPointerCapture(e.pointerId)}catch(_){}};
    const off=()=>{keys[k]=false;b.classList.remove("on")};
    b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);b.addEventListener("lostpointercapture",off)});
  const j=root.querySelector(".joy");
  if(j){const knob=j.querySelector("i");let id=null;
    const mv=e=>{if(id!==e.pointerId)return;const r=j.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joy.x=dx;joy.y=dy;knob.style.transform=`translate(${dx*36}px,${dy*36}px)`};
    j.addEventListener("pointerdown",e=>{e.preventDefault();id=e.pointerId;try{j.setPointerCapture(id)}catch(_){}mv(e)});
    j.addEventListener("pointermove",mv);
    const up=e=>{if(id!==e.pointerId)return;id=null;joy.x=joy.y=0;knob.style.transform=""};
    j.addEventListener("pointerup",up);j.addEventListener("pointercancel",up)}
  $("#ax").onclick=()=>close(null);
}
function close(result){cancelAnimationFrame(raf);removeEventListener("keydown",kd);removeEventListener("keyup",ku);ro&&ro.disconnect();
  root&&root.remove();root=null;document.body.style.overflow="";keys={};joy={x:0,y:0};const cb=onEnd;onEnd=null;cb&&cb(result)}
function msg(big,small,btn){const m=$("#amsg");m.innerHTML=(big?`<b>${big}</b>`:"")+(small?`<p>${small}</p>`:"")+(btn?`<button id="amb">${btn}</button>`:"");return m}
function loop(step){let last=performance.now();const f=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);if(root)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

/* ---------------- football ---------------- */
function football(o){o=o||{};const TEAM=o.team&&o.team.length?o.team:null,bon=p=>p.ov?1+(p.ov-80)/150:1;
  const t=TX[L],W=68,H=105,GW=18;
  open(`${t.us} 0 – 0 ${t.them}`,`<div class="joy" aria-label="joystick"><i></i></div><div class="acts"><button class="b sm pa" data-k="pass">${t.pass}</button><button class="b sm cr" data-k="cross">${t.cross}</button><button class="b sm fi" data-k="skill">${t.skill}</button><button class="b big" data-k="kick">${t.kick}</button></div>`);
  // kits: shirt, shorts, socks, number colour, skin and hair vary per player
  const KIT=[{sh:"#ff6b1a",st:"#ffffff",so:"#ff6b1a",nm:"#fff"},{sh:"#1d5fd1",st:"#0d1b3a",so:"#1d5fd1",nm:"#fff"}],GKK=[{sh:"#ffd400",st:"#222",so:"#ffd400",nm:"#222"},{sh:"#22c55e",st:"#222",so:"#22c55e",nm:"#123"}];
  const SKIN=["#f2c7a5","#e0ac83","#c68a5e","#8d5a3b","#f5d0b5"],HAIR=["#2b1a12","#5a3a22","#111","#c58b3c","#3b2a20"];
  const F0=[[34,100,1],[22,85],[46,85],[13,68],[34,72],[55,68],[34,57]];
  const mk=(team,[x,y,gk],n)=>{const yy=team?H-y:y;return{team,x,y:yy,hx:x,hy:yy,gk:!!gk,fx:0,fy:team?1:-1,cd:0,ph:Math.random()*6,mv:0,num:gk?1:[0,4,3,6,8,10,9][n],skin:SKIN[(n+team*2)%5],hair:HAIR[(n*3+team)%5]}};
  let P=[],ball,score=[0,0],time=180,pause=1.2,started=false,ctrl=null,flash=0,over=false,cam={x:34,y:80};
  const crowd=Array.from({length:900},()=>({u:Math.random(),v:Math.random(),c:["#ff6b1a","#1d5fd1","#ffffff","#ffd400","#e8392b","#0d1b3a"][Math.floor(Math.random()*6)],k:Math.random()*6}));
  function kickoff(toTeam){P=[];[0,1].forEach(tm=>F0.forEach((f,n)=>P.push(mk(tm,f,n))));
    ball={x:34,y:52.5,z:0,vx:0,vy:0,vz:0,owner:null,rot:0};if(TEAM)P.filter(p=>p.team==0).forEach((p,i)=>{const c=TEAM[i];if(c){p.nm=c.n;p.num=c.num||p.num;p.ov=c.ov}});
    const c=P.find(p=>p.team==toTeam&&p.x==34&&!p.gk&&p.y==(toTeam?H-57:57))||P.find(p=>p.team==toTeam&&!p.gk);c.x=34;c.y=toTeam?50:55;pause=1}
  kickoff(0);
  const COLS=["#ff6b1a","#e8392b","#1d5fd1","#1fae5b","#ffd400","#9b5de5","#ff5fa2","#ffffff","#111111"];
  const setKit=c=>{let sv=null;try{localStorage.setItem("arcKit",c)}catch(_){}KIT[0].sh=c;KIT[0].so=c;KIT[0].st=c=="#ffffff"?"#1d2b5a":"#ffffff";KIT[0].nm=["#ffffff","#ffd400"].includes(c)?"#222":"#fff";
    const far=["#1d5fd1","#e8392b","#1fae5b"].find(o=>o!==c&&!(c=="#9b5de5"&&o=="#1d5fd1"));KIT[1].sh=KIT[1].so=far;$("#amsg")?.querySelectorAll(".kit").forEach(k=>k.classList.toggle("on",k.dataset.kc==c))};
  let kc0="#ff6b1a";try{kc0=localStorage.getItem("arcKit")||kc0}catch(_){}
  const m0=msg("⚽",t.helpF+`<span class="kt">${t.kitT}</span><span class="kits">${COLS.map(c=>`<button class="kit" data-kc="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}</span>`,t.start);
  m0.querySelectorAll(".kit").forEach(k=>k.onclick=()=>setKit(k.dataset.kc));setKit(kc0);
  m0.querySelector("#amb").onclick=()=>{started=true;msg()};
  const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function moveTo(p,x,y,sp,dt){const dx=x-p.x,dy=y-p.y,m=Math.hypot(dx,dy);if(m<.4)return;const s=Math.min(m,sp*dt);p.x+=dx/m*s;p.y+=dy/m*s;p.fx=dx/m;p.fy=dy/m;p.mv=s/dt}
  function kick(p,tx,ty,pow,lift){const dx=tx-ball.x,dy=ty-ball.y,m=Math.hypot(dx,dy)||1;ball.vx=dx/m*pow;ball.vy=dy/m*pow;ball.vz=lift||0;ball.owner=null;p.cd=.35;chime([520])}
  function step(dt){
    if(!started||over){draw(dt);return}
    if(flash>0){flash-=dt;if(flash<=0)msg();draw(dt);return}
    time-=dt;$("#atm").textContent=fmt(time);
    if(time<=0){over=true;const r=score[0]>score[1]?"win":score[0]==score[1]?"draw":"lose";chime(r=="win"?[523,659,784,1046]:[392,330]);
      msg(t.time,`${t.us} ${score[0]} – ${score[1]} ${t.them}<br>${t[r]}`,t.back).querySelector("#amb").onclick=()=>close({kind:"football",result:r,score});draw(dt);return}
    if(pause>0){pause-=dt;draw(dt);return}
    P.forEach(p=>{p.cd=Math.max(0,p.cd-dt);p.mv*=.8});
    const ours=P.filter(p=>p.team==0&&!p.gk),near=ours.reduce((a,b)=>d(a,ball)<d(b,ball)?a:b);
    if(ball.owner&&ball.owner.team==0&&!ball.owner.gk)ctrl=ball.owner;
    if(!ctrl||(ctrl!==near&&ball.owner!==ctrl&&d(near,ball)+4<d(ctrl,ball)))ctrl=near;
    let ix=joy.x+((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0),iy=joy.y+((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0);
    const im=Math.hypot(ix,iy);if(im>1){ix/=im;iy/=im}
    if(im>.15){const sp=(ball.owner===ctrl?18:20)*bon(ctrl);ctrl.x+=ix*sp*dt;ctrl.y+=iy*sp*dt;ctrl.fx=ix/Math.max(im,.01);ctrl.fy=iy/Math.max(im,.01);ctrl.mv=sp*Math.min(1,im)}
    const has=ball.owner===ctrl||(!ball.owner&&d(ctrl,ball)<3.2&&ball.z<1.5);
    const act=a=>{const v=keys[a]||(a=="kick"&&keys[" "])||(a=="pass"&&keys.p)||(a=="cross"&&keys.c)||(a=="skill"&&keys.f);if(v){keys[a]=false;if(a=="kick")keys[" "]=false;keys.p=keys.c=keys.f=false}return v&&has};
    const mates=ours.filter(m=>m!==ctrl);
    if(act("kick"))kick(ctrl,W/2+(ctrl.x-W/2)*.2+(Math.random()-.5)*8*(ctrl.ov?Math.max(.3,(100-ctrl.ov)/18):1),-2,ctrl.y<45?60:68,ctrl.y<45?7:9);
    else if(act("pass")&&mates.length){const sc=m=>{const dx=m.x-ctrl.x,dy=m.y-ctrl.y,dd=Math.hypot(dx,dy)||1,cs=(dx*ctrl.fx+dy*ctrl.fy)/dd;return dd*(1.6-cs)+(dy>0?6:0)};
      const tg=mates.reduce((a,b)=>sc(a)<sc(b)?a:b),dd=d(tg,ctrl);kick(ctrl,tg.x,tg.y-1.5,Math.min(55,24+dd*.9),1.5)}
    else if(act("cross")){const box=mates.filter(m=>m.y<ctrl.y-4).sort((a,b)=>a.y-b.y)[0];const tx=box&&box.y<40?box.x:W/2+(Math.random()-.5)*12,ty=box&&box.y<40?box.y-2:11,dd=Math.hypot(tx-ctrl.x,ty-ctrl.y);
      kick(ctrl,tx,ty,Math.min(62,22+dd*.85),13);if(box&&box.y>=40){box.hx0=box.hx0??box.hx;box.run=2.2}}
    else if(act("skill")&&ball.owner===ctrl){const opp=P.filter(q=>q.team==1).reduce((a,b)=>d(a,ctrl)<d(b,ctrl)?a:b),side=(opp.x>ctrl.x?-1:1);
      ctrl.dash=.32;ctrl.dvx=side*22+ctrl.fx*10;ctrl.dvy=-16;P.forEach(q=>{if(q.team==1&&d(q,ctrl)<7)q.cd=Math.max(q.cd,1.1)});chime([660,880,990]);ctrl.skillT=.6}
    const by=ball.y;
    P.forEach(p=>{if(p===ctrl)return;
      if(p.gk){const gy=p.team?4:101,tx=Math.max(W/2-GW/2+1,Math.min(W/2+GW/2-1,ball.x));
        const close=Math.abs(ball.y-gy)<13&&!ball.owner;moveTo(p,close?ball.x:tx,close?ball.y:gy,p.team?12:14,dt);
        if(ball.owner===p&&p.cd<=0)kick(p,W/2+(Math.random()-.5)*36,p.team?62:43,48,9);return}
      if(p.team==1){const mates=P.filter(q=>q.team==1&&!q.gk),chaser=mates.reduce((a,b)=>d(a,ball)<d(b,ball)?a:b);
        if(ball.owner===p){moveTo(p,W/2+(p.x-W/2)*.6,H+2,13,dt);
          const press=P.some(q=>q.team==0&&d(q,p)<4);
          if(p.y>H-27&&p.cd<=0)kick(p,W/2+(Math.random()-.5)*GW*1.3,H+2,46,5);
          else if(press&&p.cd<=0&&Math.random()<dt*1.5){const fw=mates.filter(m=>m!==p&&m.y>p.y+5);if(fw.length){const m=fw[Math.floor(Math.random()*fw.length)];kick(p,m.x,m.y+2,36,3)}}}
        else if(p===chaser&&ball.owner?.team!==1)moveTo(p,ball.x,ball.y,12.5,dt);
        else moveTo(p,p.hx+(ball.x-W/2)*.25,p.hy+(by-H/2)*.55,10,dt)}
      else{if(ball.owner===p){moveTo(p,p.x,p.y-1,13,dt);if(p.cd<=0&&Math.random()<dt*.8)kick(p,W/2,-2,45,5)}
        else if(!(p.run>0))moveTo(p,p.hx+(ball.x-W/2)*.25,p.hy+(by-H/2)*.55,10.5,dt)}});
    P.forEach(p=>{if(p.dash>0){p.dash-=dt;p.x+=p.dvx*dt;p.y+=p.dvy*dt;p.mv=24;p.fx=p.dvx/Math.hypot(p.dvx,p.dvy);p.fy=p.dvy/Math.hypot(p.dvx,p.dvy)}if(p.skillT>0)p.skillT-=dt;
      if(p.run>0&&p!==ctrl){p.run-=dt;moveTo(p,W/2+(p.x-W/2)*.5,12,16,dt)}});
    P.forEach(p=>{p.x=Math.max(1,Math.min(W-1,p.x));p.y=Math.max(1,Math.min(H-1,p.y));p.ph+=p.mv*dt*.9});
    if(ball.owner){const o=ball.owner;
      P.forEach(q=>{if(q.team!==o.team&&d(q,o)<2.6&&q.cd<=0&&Math.random()<dt*(q===ctrl?6:(o===ctrl?1:2))){ball.owner=q;o.cd=.6;chime([300])}})}
    else{P.forEach(p=>{if(!ball.owner&&p.cd<=0&&ball.z<1.6&&d(p,ball)<2.3&&Math.hypot(ball.vx,ball.vy)<(p.gk?75:40))ball.owner=p})}
    if(ball.owner){const o=ball.owner;ball.x=o.x+o.fx*1.5;ball.y=o.y+o.fy*1.5+.3;ball.vx=ball.vy=0;ball.z=0;ball.vz=0;ball.rot+=o.mv*dt*.8}
    else{ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;const fr=Math.max(0,1-(ball.z>0?.25:1.1)*dt);ball.vx*=fr;ball.vy*=fr;ball.rot+=Math.hypot(ball.vx,ball.vy)*dt*.8;
      ball.vz-=30*dt;ball.z+=ball.vz*dt;if(ball.z<0){ball.z=0;ball.vz=-ball.vz*.4;if(ball.vz<2)ball.vz=0}}
    if(ball.x<.5||ball.x>W-.5){ball.vx*=-.6;ball.x=Math.max(.5,Math.min(W-.5,ball.x));if(ball.owner)ball.owner=null}
    const inGoal=Math.abs(ball.x-W/2)<GW/2&&ball.z<4;
    if(ball.y<0||ball.y>H){if(inGoal){const s=ball.y<0?0:1;score[s]++;$("#asc").textContent=`${t.us} ${score[0]} – ${score[1]} ${t.them}`;
        chime(s==0?[523,659,784,1046,1318]:[440,330]);msg(t.goal,`${t.us} ${score[0]} – ${score[1]} ${t.them}`);flash=1.8;ball.y=s==0?-1.5:H+1.5;ball.vx=ball.vy=0;setTimeout(()=>{},0);
        const k=s==0?1:0;setTimeout(()=>{if(!over)kickoff(k)},1700);ctrl=null}
      else{ball.vy*=-.5;ball.y=Math.max(0,Math.min(H,ball.y));ball.owner=null}}
    draw(dt)}
  function player(p,x,y,s){const k=KIT[p.team],g=p.gk?GKK[p.team]:k,run=Math.min(1,p.mv/8),sw=Math.sin(p.ph)*run,u=s;
    const back=p.fy<0;// seen from behind when running up the screen
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle="rgba(0,0,0,.28)";ctx.beginPath();ctx.ellipse(u*.25,0,u*1.15,u*.45,0,0,7);ctx.fill();
    if(p===ctrl){ctx.strokeStyle="#ffe14d";ctx.lineWidth=u*.22;ctx.beginPath();ctx.ellipse(0,0,u*1.6,u*.7,0,0,7);ctx.stroke()}
    if(p.nm&&p.team==0){ctx.font=`800 ${u*(p===ctrl?.85:.6)}px Nunito,sans-serif`;ctx.textAlign="center";ctx.lineWidth=u*.18;ctx.strokeStyle="rgba(0,0,0,.6)";const nn=p.nm.split(" ").slice(-1)[0];ctx.strokeText(nn,0,-u*5.1);ctx.fillStyle=p===ctrl?"#ffe14d":"#fff";ctx.fillText(nn,0,-u*5.1)}
    if(p.skillT>0){ctx.font=`${u*2.2}px sans-serif`;ctx.textAlign="center";ctx.fillText("✨",0,-u*5.5)}
    // legs and boots
    [[-1,sw],[1,-sw]].forEach(([sd,a])=>{ctx.save();ctx.translate(sd*u*.32,-u*1.75);ctx.rotate(a*.55);
      ctx.fillStyle=p.skin;ctx.fillRect(-u*.18,0,u*.36,u*.75);ctx.fillStyle=g.so;ctx.fillRect(-u*.2,u*.7,u*.4,u*.8);ctx.fillStyle="#111";ctx.beginPath();ctx.ellipse(0,u*1.55,u*.28,u*.18,0,0,7);ctx.fill();ctx.restore()});
    // shorts
    ctx.fillStyle=g.st;ctx.beginPath();ctx.roundRect(-u*.62,-u*2.15,u*1.24,u*.75,u*.15);ctx.fill();
    // arms
    [[-1,-sw],[1,sw]].forEach(([sd,a])=>{ctx.save();ctx.translate(sd*u*.72,-u*3.35);ctx.rotate(a*.6+sd*.12);ctx.fillStyle=g.sh;ctx.fillRect(-u*.2,0,u*.4,u*.55);ctx.fillStyle=p.skin;ctx.fillRect(-u*.16,u*.5,u*.32,u*.65);ctx.restore()});
    // torso
    ctx.fillStyle=g.sh;ctx.beginPath();ctx.roundRect(-u*.7,-u*3.45,u*1.4,u*1.45,u*.3);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.18)";ctx.fillRect(-u*.7,-u*3.45,u*.25,u*1.4);
    if(back){ctx.fillStyle=g.nm;ctx.font=`900 ${u*.9}px Nunito,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(p.num,0,-u*2.7)}
    else{ctx.fillStyle=g.nm;ctx.beginPath();ctx.arc(u*.3,-u*3.05,u*.12,0,7);ctx.fill()}
    // head
    ctx.fillStyle=p.skin;ctx.fillRect(-u*.15,-u*3.7,u*.3,u*.3);ctx.beginPath();ctx.arc(0,-u*4.1,u*.55,0,7);ctx.fill();
    ctx.fillStyle=p.hair;ctx.beginPath();if(back)ctx.arc(0,-u*4.12,u*.57,Math.PI*.95,Math.PI*2.05);else ctx.arc(0,-u*4.2,u*.56,Math.PI*1.05,Math.PI*1.95);ctx.fill();
    if(back){ctx.beginPath();ctx.arc(0,-u*4.05,u*.5,0,Math.PI*2);ctx.fill()}
    else{ctx.fillStyle="#222";ctx.beginPath();ctx.arc(-u*.2,-u*4.05,u*.07,0,7);ctx.arc(u*.2,-u*4.05,u*.07,0,7);ctx.fill()}
    ctx.restore()}
  function draw(dt){const cw=cv.width,ch=cv.height,vwU=Math.min(46,Math.max(34,cw/ch*60)),s=cw/vwU,vh=ch/s;
    const tx=ball.x,ty=ball.y-vh*.05;cam.x+=(tx-cam.x)*Math.min(1,(dt||.016)*4);cam.y+=(ty-cam.y)*Math.min(1,(dt||.016)*4);
    const M=10;cam.x=Math.max(vwU/2-M,Math.min(W+M-vwU/2,cam.x));cam.y=Math.max(vh/2-M,Math.min(H+M-vh/2,cam.y));
    const X=x=>(x-cam.x)*s+cw/2,Y=y=>(y-cam.y)*s+ch/2;
    // stands and crowd
    ctx.fillStyle="#1b2433";ctx.fillRect(0,0,cw,ch);
    const sx0=X(-9),sx1=X(W+9),sy0=Y(-9),sy1=Y(H+9);
    crowd.forEach(c=>{let px,py;const side=Math.floor(c.k);if(side<2){px=c.u<.5?X(-9-c.v*14):X(W+9+c.v*14);py=Y(-20+c.u*2%1*(H+40))}else if(side<4){px=X(-20+c.u*(W+40));py=Y(-9-c.v*14)}else{px=X(-20+c.u*(W+40));py=Y(H+9+c.v*14)}
      if(px<-10||px>cw+10||py<-10||py>ch+10)return;ctx.fillStyle=c.c;ctx.beginPath();ctx.arc(px,py,s*.45,0,7);ctx.fill();ctx.fillStyle="#f2c7a5";ctx.beginPath();ctx.arc(px,py-s*.5,s*.28,0,7);ctx.fill()});
    // ad boards
    ctx.fillStyle="#0d1b3a";ctx.fillRect(sx0,sy0,sx1-sx0,s*1.6);ctx.fillRect(sx0,sy1-s*1.6,sx1-sx0,s*1.6);ctx.fillRect(sx0,sy0,s*1.6,sy1-sy0);ctx.fillRect(sx1-s*1.6,sy0,s*1.6,sy1-sy0);
    ctx.fillStyle="#ffc83d";ctx.font=`900 ${s*1.1}px Nunito,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";
    for(let k=0;k<3;k++){ctx.fillText("LER A BRINCAR",X(W*(k+.5)/3),sy0+s*.85);ctx.fillText("LER A BRINCAR",X(W*(k+.5)/3),sy1-s*.75)}
    // grass with mowing stripes
    const gx0=X(-7.4),gy0=Y(-7.4);ctx.fillStyle="#2f8f3a";ctx.fillRect(gx0,gy0,(W+14.8)*s,(H+14.8)*s);
    for(let i=0;i<14;i++){ctx.fillStyle=i%2?"#3ea64b":"#37993f";ctx.fillRect(X(0),Y(i*H/14),W*s,H/14*s+1)}
    ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=Math.max(2,s*.22);
    ctx.strokeRect(X(0),Y(0),W*s,H*s);ctx.beginPath();ctx.moveTo(X(0),Y(H/2));ctx.lineTo(X(W),Y(H/2));ctx.stroke();
    ctx.beginPath();ctx.arc(X(W/2),Y(H/2),9.15*s,0,7);ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(X(W/2),Y(H/2),s*.4,0,7);ctx.fill();
    [[0,1],[H,-1]].forEach(([y,dr])=>{ctx.strokeRect(X(W/2-20),Y(dr>0?y:y-16.5),40*s,16.5*s);ctx.strokeRect(X(W/2-9),Y(dr>0?y:y-5.5),18*s,5.5*s);
      ctx.beginPath();ctx.arc(X(W/2),Y(y+dr*11),s*.35,0,7);ctx.fill();ctx.beginPath();ctx.arc(X(W/2),Y(y+dr*11),9.15*s,dr>0?.65:Math.PI+.65,dr>0?Math.PI-.65:-.65);ctx.stroke();
      // goal with net depth
      const gx=X(W/2-GW/2),gy=Y(y),gd=dr*-3.2*s;ctx.fillStyle="rgba(255,255,255,.22)";ctx.fillRect(gx,Math.min(gy,gy+gd),GW*s,Math.abs(gd));
      ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=1;for(let q=0;q<=GW;q+=1.5){ctx.beginPath();ctx.moveTo(X(W/2-GW/2+q),gy);ctx.lineTo(X(W/2-GW/2+q),gy+gd);ctx.stroke()}
      for(let q=0;q<=3.2;q+=.8){ctx.beginPath();ctx.moveTo(gx,gy+dr*-q*s);ctx.lineTo(gx+GW*s,gy+dr*-q*s);ctx.stroke()}
      ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(3,s*.4);ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+gd);ctx.lineTo(gx+GW*s,gy+gd);ctx.lineTo(gx+GW*s,gy);ctx.stroke();ctx.lineWidth=Math.max(2,s*.22)});
    // players and ball sorted by depth
    const things=P.map(p=>({y:p.y,f:()=>player(p,X(p.x),Y(p.y),s*.95)}));
    things.push({y:ball.y,f:()=>{const bx=X(ball.x),byy=Y(ball.y),br=s*.6;ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(bx+br*.2,byy+br*.4,br*(1-Math.min(.5,ball.z/12)),br*.5,0,0,7);ctx.fill();
      const zy=byy-ball.z*s*.6;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(bx,zy,br,0,7);ctx.fill();ctx.strokeStyle="#333";ctx.lineWidth=1;ctx.stroke();
      ctx.fillStyle="#222";for(let q=0;q<3;q++){const a=ball.rot+q*2.1;ctx.beginPath();ctx.arc(bx+Math.cos(a)*br*.5,zy+Math.sin(a)*br*.5,br*.22,0,7);ctx.fill()}}});
    things.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
    // mini map
    const mw=Math.min(70*dpr,cw*.18),mh=mw*H/W,mx=cw-mw-8*dpr,my=8*dpr;ctx.fillStyle="rgba(20,80,30,.8)";ctx.fillRect(mx,my,mw,mh);ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=1;ctx.strokeRect(mx,my,mw,mh);
    P.forEach(p=>{ctx.fillStyle=p===ctrl?"#ffe14d":KIT[p.team].sh;ctx.beginPath();ctx.arc(mx+p.x/W*mw,my+p.y/H*mh,2.2*dpr,0,7);ctx.fill()});
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(mx+ball.x/W*mw,my+ball.y/H*mh,2*dpr,0,7);ctx.fill()}
  loop(step);
}

/* ---------------- platformer ---------------- */
function platformer(){
  const t=TX[L];
  open(`${t.coins}: 0`,`<div class="pad"><button class="b" data-k="left" aria-label="◀">◀</button><button class="b" data-k="right" aria-label="▶">▶</button></div><button class="b big" data-k="jump">${t.jump}</button>`);
  const ROWS=12,LET="ABCDEFGHIJLMNOPQRSTUVXZ";
  let lvl=1,solid,coins,enemies,len,flagX,time=180,started=false,over=false,got=0,flash=0,checkpoint=2,inv=0,camX=0,anim=0;
  const pl={x:2,y:6,vx:0,vy:0,w:.8,h:.9,on:false,face:1};
  function build(){len=110+lvl*30;solid=Array.from({length:len},()=>Array(ROWS).fill(0));coins=[];enemies=[];
    let h=2;for(let x=0;x<len;x++){
      if(x>12&&x<len-12&&Math.random()<.08+lvl*.01){const g=2+(Math.random()<.4?1:0);x+=g-1;continue}
      if(x>8&&Math.random()<.12)h=Math.max(2,Math.min(4,h+(Math.random()<.5?1:-1)));
      for(let y=ROWS-h;y<ROWS;y++)solid[x][y]=y==ROWS-h?1:2;
      if(x>10&&x<len-10&&Math.random()<.05+lvl*.012)enemies.push({x:x+.1,y:ROWS-h-.8,vx:-1.6-Math.random()*.8-lvl*.2,w:.8,h:.8,dead:0});
      if(Math.random()<.18)coins.push({x:x+.5,y:ROWS-h-1.5,l:LET[Math.floor(Math.random()*LET.length)],got:false})}
    for(let x=14;x<len-14;x+=6+Math.floor(Math.random()*6)){const y=5+Math.floor(Math.random()*3),w=3+Math.floor(Math.random()*3);
      for(let i=0;i<w;i++){if(x+i<len)solid[x+i][y]=3}for(let i=0;i<w;i++)coins.push({x:x+i+.5,y:y-1.2,l:LET[Math.floor(Math.random()*LET.length)],got:false})}
    flagX=len-5;for(let x=len-8;x<len;x++)for(let y=0;y<ROWS;y++)solid[x][y]=y>=ROWS-2?(y==ROWS-2?1:2):0;
    pl.x=2;pl.y=4;pl.vx=pl.vy=0;checkpoint=2;camX=0}
  build();
  msg("👾",t.helpP,t.start).querySelector("#amb").onclick=()=>{started=true;msg()};
  const S=(x,y)=>x>=0&&x<len&&y<ROWS&&(y<0?0:solid[Math.floor(x)][Math.floor(y)]);
  const solidAt=(x,y)=>{if(y<0)return 0;if(y>=ROWS)return 0;const tx=Math.floor(x),ty=Math.floor(y);if(tx<0||tx>=len)return 1;return solid[tx][ty]};
  function collide(o,dt){o.x+=o.vx*dt;
    if(o.vx>0&&(solidAt(o.x+o.w,o.y+.05)||solidAt(o.x+o.w,o.y+o.h-.05))){o.x=Math.floor(o.x+o.w)-o.w-.001;o.vx=o.isE?-o.vx:0}
    if(o.vx<0&&(solidAt(o.x,o.y+.05)||solidAt(o.x,o.y+o.h-.05))){o.x=Math.floor(o.x)+1.001;o.vx=o.isE?-o.vx:0}
    o.y+=o.vy*dt;o.on=false;
    if(o.vy>0&&(solidAt(o.x+.05,o.y+o.h)||solidAt(o.x+o.w-.05,o.y+o.h))){o.y=Math.floor(o.y+o.h)-o.h;o.vy=0;o.on=true}
    if(o.vy<0&&(solidAt(o.x+.05,o.y)||solidAt(o.x+o.w-.05,o.y))){o.y=Math.floor(o.y)+1;o.vy=0}}
  function hurt(){inv=1.6;pl.x=checkpoint;pl.y=2;pl.vx=pl.vy=0;chime([300,220]);got=Math.max(0,got-3);$("#asc").textContent=`${t.coins}: ${got} · ${t.level} ${lvl}`}
  function step(dt){anim+=dt;
    if(!started||over){draw();return}
    if(flash>0){flash-=dt;if(flash<=0){msg();lvl++;build()}draw();return}
    time-=dt;$("#atm").textContent=fmt(time);
    if(time<=0){over=true;chime([523,659,784]);msg(t.time,`${t.coins}: ${got} · ${t.level} ${lvl}`,t.back).querySelector("#amb").onclick=()=>close({kind:"platform",coins:got,level:lvl});draw();return}
    inv=Math.max(0,inv-dt);
    const dir=(keys.right||keys.arrowright||keys.d?1:0)-(keys.left||keys.arrowleft||keys.a?1:0);
    pl.vx+= (dir*8-pl.vx)*Math.min(1,dt*(pl.on?12:5));if(dir)pl.face=dir;
    if((keys.jump||keys[" "]||keys.arrowup||keys.w)&&pl.on){pl.vy=-15.5;chime([880]);keys[" "]=keys.arrowup=keys.w=false}
    if(!(keys.jump||keys[" "]||keys.arrowup||keys.w)&&pl.vy<-6)pl.vy+=60*dt;
    pl.vy=Math.min(22,pl.vy+38*dt);collide(pl,dt);
    if(pl.x>checkpoint+20&&pl.on)checkpoint=Math.floor(pl.x);
    if(pl.y>ROWS+1)hurt();
    coins.forEach(c=>{if(!c.got&&Math.abs(pl.x+pl.w/2-c.x)<.8&&Math.abs(pl.y+pl.h/2-c.y)<.9){c.got=true;got++;chime([988,1318]);$("#asc").textContent=`${t.coins}: ${got} · ${t.level} ${lvl}`}});
    enemies.forEach(e=>{if(e.dead){e.dead+=dt;return}e.isE=true;e.vy=(e.vy||0)+38*dt;
      const ahead=e.x+(e.vx>0?e.w+.05:-.05);if(e.on&&!solidAt(ahead,e.y+e.h+.2))e.vx=-e.vx;collide(e,dt);if(e.y>ROWS+1)e.dead=1;
      if(inv<=0&&pl.x<e.x+e.w&&pl.x+pl.w>e.x&&pl.y<e.y+e.h&&pl.y+pl.h>e.y){
        if(pl.vy>2&&pl.y+pl.h-e.y<.55){e.dead=.01;pl.vy=-11;got+=2;chime([660,990]);$("#asc").textContent=`${t.coins}: ${got} · ${t.level} ${lvl}`}else hurt()}});
    if(pl.x>flagX){chime([523,659,784,1046,1318]);got+=10;msg(t.flag,`${t.level} ${lvl+1}!`);flash=2;$("#asc").textContent=`${t.coins}: ${got} · ${t.level} ${lvl}`}
    draw()}
  function draw(){const cw=cv.width,ch=cv.height,s=Math.min(ch/ROWS,cw/9),vw=cw/s,WH=ROWS*s,oy=Math.max(0,ch-WH-(ch>cw?130*dpr:0));
    camX+=((pl.x-vw*.4)-camX)*.15;camX=Math.max(0,Math.min(len-vw,camX));
    const g=ctx.createLinearGradient(0,0,0,ch);g.addColorStop(0,"#7cc8ff");g.addColorStop(1,"#d8f1ff");ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
    ctx.fillStyle="#fff3b0";ctx.beginPath();ctx.arc(cw*.82,oy+WH*.16,s*1.1,0,7);ctx.fill();ctx.save();ctx.translate(0,oy);
    [[.15,"#a7d8a0",5.5,3],[.35,"#7fc276",4.2,2.2]].forEach(([par,col,hh,amp])=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,WH);
      for(let x=0;x<=cw;x+=8*dpr){const wx=x/s+camX*par;ctx.lineTo(x,WH-(hh+Math.sin(wx*.35)*amp*.5+Math.sin(wx*.13)*amp*.5)*s)}ctx.lineTo(cw,WH);ctx.fill()});
    ctx.fillStyle="rgba(255,255,255,.9)";for(let i=0;i<6;i++){const cx=((i*9-camX*.25)%(vw+6)+vw+6)%(vw+6)-3,cy=1+(i%3)*.9;[[0,0,.8],[.7,-.3,.9],[1.5,0,.7]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc((cx+a)*s,(cy+b)*s,r*s,0,7);ctx.fill()})}
    const x0=Math.floor(camX),x1=Math.min(len,Math.ceil(camX+vw)+1);
    for(let x=x0;x<x1;x++)for(let y=0;y<ROWS;y++){const v=solid[x][y];if(!v)continue;const px=(x-camX)*s,py=y*s;
      if(v==3){ctx.fillStyle="#e07a5f";ctx.fillRect(px,py,s+1,s*.55);ctx.fillStyle="#f2a07b";ctx.fillRect(px,py,s+1,s*.15);ctx.fillStyle="#b85c44";ctx.fillRect(px+s*.45,py+s*.15,s*.1,s*.4)}
      else{ctx.fillStyle="#9c6b3f";ctx.fillRect(px,py,s+1,s+1);ctx.fillStyle="#86592f";ctx.fillRect(px+s*.2,py+s*.55,s*.18,s*.12);ctx.fillRect(px+s*.62,py+s*.25,s*.14,s*.1);
        if(v==1){ctx.fillStyle="#4cc35a";ctx.fillRect(px,py,s+1,s*.32);ctx.fillStyle="#6fdc7b";ctx.fillRect(px,py,s+1,s*.1)}}}
    const fx=(flagX-camX)*s,fy=(ROWS-2)*s;ctx.fillStyle="#eee";ctx.fillRect(fx,fy-s*5,s*.15,s*5);ctx.fillStyle="#ff4d6d";ctx.beginPath();ctx.moveTo(fx+s*.15,fy-s*5);ctx.lineTo(fx+s*1.6,fy-s*4.4);ctx.lineTo(fx+s*.15,fy-s*3.8);ctx.fill();
    coins.forEach(c=>{if(c.got||c.x<camX-1||c.x>camX+vw+1)return;const px=(c.x-camX)*s,py=(c.y+Math.sin(anim*4+c.x)*.08)*s;
      ctx.fillStyle="#ffc83d";ctx.beginPath();ctx.arc(px,py,s*.36,0,7);ctx.fill();ctx.strokeStyle="#d89b00";ctx.lineWidth=s*.06;ctx.stroke();
      ctx.fillStyle="#7a4b00";ctx.font=`900 ${s*.42}px Nunito,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(c.l,px,py+s*.02)});
    enemies.forEach(e=>{if(e.dead>.4||e.x<camX-2||e.x>camX+vw+2)return;const px=(e.x-camX)*s,py=e.y*s,sq=e.dead?.4:1+Math.sin(anim*8+e.x)*.06;
      ctx.fillStyle="#8e5cf7";ctx.beginPath();ctx.ellipse(px+e.w*s/2,py+e.h*s-(e.h*s*sq)/2,e.w*s*.55,e.h*s*.5*sq,0,0,7);ctx.fill();
      if(!e.dead){ctx.fillStyle="#fff";[.3,.62].forEach(k=>{ctx.beginPath();ctx.arc(px+k*e.w*s,py+e.h*s*.45,s*.12,0,7);ctx.fill()});ctx.fillStyle="#222";[.3,.62].forEach(k=>{ctx.beginPath();ctx.arc(px+k*e.w*s+(e.vx>0?1:-1)*s*.04,py+e.h*s*.47,s*.06,0,7);ctx.fill()})}});
    if(!(inv>0&&Math.floor(anim*12)%2)){const px=(pl.x-camX)*s,py=pl.y*s,w=pl.w*s,h=pl.h*s,st=pl.on?1+Math.abs(Math.sin(anim*14))*.05*Math.min(1,Math.abs(pl.vx)):1.08,sw=pl.on?1:.92;
      ctx.save();ctx.translate(px+w/2,py+h);ctx.scale(pl.face*sw,st);
      ctx.fillStyle="#ff7a93";ctx.beginPath();ctx.moveTo(-w*.35,-h*.85);ctx.lineTo(-w*.45,-h*1.2);ctx.lineTo(-w*.1,-h*.95);ctx.fill();ctx.beginPath();ctx.moveTo(w*.35,-h*.85);ctx.lineTo(w*.45,-h*1.2);ctx.lineTo(w*.1,-h*.95);ctx.fill();
      ctx.fillStyle="#2cc9a8";ctx.beginPath();ctx.moveTo(-w*.5,0);ctx.lineTo(-w*.5,-h*.55);ctx.quadraticCurveTo(-w*.5,-h,0,-h);ctx.quadraticCurveTo(w*.5,-h,w*.5,-h*.55);ctx.lineTo(w*.5,0);ctx.closePath();ctx.fill();
      ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(w*.06,-h*.58,w*.24,0,7);ctx.fill();ctx.fillStyle="#2a7de1";ctx.beginPath();ctx.arc(w*.12,-h*.56,w*.13,0,7);ctx.fill();ctx.fillStyle="#123";ctx.beginPath();ctx.arc(w*.14,-h*.56,w*.07,0,7);ctx.fill();
      ctx.strokeStyle="#123";ctx.lineWidth=w*.06;ctx.beginPath();ctx.arc(w*.05,-h*.3,w*.16,.2,Math.PI-.2);ctx.stroke();
      const leg=pl.on?Math.sin(anim*16)*w*.12*Math.min(1,Math.abs(pl.vx)/4):0;ctx.fillStyle="#16a98f";ctx.fillRect(-w*.32+leg,-h*.05,w*.22,h*.12);ctx.fillRect(w*.1-leg,-h*.05,w*.22,h*.12);
      ctx.restore()}
    ctx.restore();ctx.fillStyle="#9c6b3f";ctx.fillRect(0,oy+WH,cw,ch-oy-WH)}
  loop(step);
}
/* ---------------- corrida da Chita (corrida rápida original) ---------------- */
function dash(){
  const t=TX[L];
  open(`💎 0`,`<button class="b big sl" data-k="slide">${t.slide}</button><button class="b big" data-k="jump">${t.jump}</button>`);
  const GY=8;let x=0,v=9,time=180,started=false,over=false,gems=0,anim=0,boost=0,hitT=0,obs=[],gemL=[],gx=30,slideT=0,jumps=0,best=0;
  const pl={y:GY,vy:0,on:true};
  function gen(){while(gx<x+60){const k=Math.random();
      if(k<.3)obs.push({x:gx,k:"rock"});else if(k<.5)obs.push({x:gx,k:"bird"});else if(k<.62)obs.push({x:gx,k:"pad"});else if(k<.72)obs.push({x:gx,k:"spring"});else if(k<.82)obs.push({x:gx,k:"gap",w:2.2+Math.random()*1.2});
      const n=4+Math.floor(Math.random()*4),arc=Math.random()<.5;for(let i=0;i<n;i++)gemL.push({x:gx+4+i*1.1,y:GY-1.2-(arc?Math.sin(i/(n-1)*Math.PI)*2.6:0),got:false});
      gx+=10+Math.random()*9}}
  gen();
  msg("🐆",t.helpD,t.start).querySelector("#amb").onclick=()=>{started=true;msg()};
  const gapAt=px=>obs.some(o=>o.k=="gap"&&px>o.x&&px<o.x+o.w);
  function step(dt){anim+=dt;
    if(!started||over){draw();return}
    time-=dt;$("#atm").textContent=fmt(time);
    if(time<=0){over=true;chime([523,659,784]);msg(t.time,`💎 ${gems}`,t.back).querySelector("#amb").onclick=()=>close({kind:"dash",gems});draw();return}
    boost=Math.max(0,boost-dt);hitT=Math.max(0,hitT-dt);
    const target=Math.min(19,10+x/180)+(boost>0?8:0);v+=(target-v)*Math.min(1,dt*(boost>0?4:1.2));if(hitT>0)v=Math.min(v,6);
    x+=v*dt;
    if((keys.jump||keys[" "]||keys.arrowup||keys.w)){keys.jump=keys[" "]=keys.arrowup=keys.w=false;if(pl.on||jumps<2){pl.vy=jumps?-11:-13;pl.on=false;jumps++;chime([880+jumps*120]);slideT=0}}
    if((keys.slide||keys.arrowdown||keys.s)&&pl.on){slideT=.7;keys.arrowdown=keys.s=false}
    slideT=Math.max(0,slideT-dt);
    pl.vy+=34*dt;pl.y+=pl.vy*dt;const px=x+2;
    if(pl.y>=GY&&!gapAt(px)&&pl.y<GY+.6){pl.y=GY;pl.vy=0;pl.on=true;jumps=0}else pl.on=false;
    if(pl.y>GY+3){hitT=1.2;gems=Math.max(0,gems-5);chime([300,220]);pl.y=GY-3;pl.vy=0;x+=3}
    obs.forEach(o=>{if(o.done)return;const dx=o.x-px;
      if(o.k=="rock"&&Math.abs(dx)<.7&&pl.y>GY-1){o.done=1;if(hitT<=0){hitT=1;gems=Math.max(0,gems-3);chime([300,220])}}
      if(o.k=="bird"&&Math.abs(dx)<.8&&slideT<=0&&pl.y>GY-2.6&&pl.y<GY+.1){o.done=1;if(hitT<=0){hitT=1;gems=Math.max(0,gems-3);chime([300,220])}}
      if(o.k=="pad"&&Math.abs(dx)<.8&&pl.on){o.done=1;boost=2.2;chime([660,880,1100])}
      if(o.k=="spring"&&Math.abs(dx)<.7&&pl.y>GY-.5){o.done=1;pl.vy=-19;pl.on=false;jumps=1;chime([500,1000])}});
    gemL.forEach(g=>{if(!g.got&&Math.abs(g.x-px)<.7&&Math.abs(g.y-(pl.y-(slideT>0?.4:.8)))<1){g.got=true;gems++;chime([1318])}});
    obs=obs.filter(o=>o.x>x-10);gemL=gemL.filter(g=>g.x>x-10);gen();
    $("#asc").textContent=`💎 ${gems}`;draw()}
  function draw(){const cw=cv.width,ch=cv.height,s=Math.min(ch/11,cw/13),gy=Math.min(ch-(ch>cw?150*dpr:40*dpr),ch*.82),ox=2*s;
    const g=ctx.createLinearGradient(0,0,0,ch);g.addColorStop(0,"#ffb86b");g.addColorStop(.6,"#ffe3a3");g.addColorStop(1,"#ffe9b8");ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
    ctx.fillStyle="#fff4c2";ctx.beginPath();ctx.arc(cw*.8,gy-6.5*s,1.3*s,0,7);ctx.fill();
    [[.1,"#e9a86a",3],[.3,"#d98f52",1.8]].forEach(([par,col,hh])=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,gy);for(let px=0;px<=cw;px+=8*dpr){const wx=px/s+x*par;ctx.lineTo(px,gy-(hh+Math.sin(wx*.3)*1+Math.sin(wx*.11)*.8)*s)}ctx.lineTo(cw,gy);ctx.fill()});
    for(let i=0;i<5;i++){const tx=((i*7.3-x*.5)%36+36)%36*s;ctx.fillStyle="#6b4a2b";ctx.fillRect(tx,gy-3.4*s,.25*s,2.4*s);ctx.fillStyle="#5c8f3a";ctx.beginPath();ctx.ellipse(tx+.12*s,gy-3.6*s,1.6*s,.5*s,0,0,7);ctx.fill()}
    const X=wx=>(wx-x)*s+ox,Y=wy=>gy+(wy-GY)*s;
    for(let wx=Math.floor(x-ox/s)-1;wx<x+cw/s+1;wx++){if(gapAt(wx+.5))continue;const px=X(wx);ctx.fillStyle=wx%2?"#b77a3f":"#c98a4b";ctx.fillRect(px,gy,s+1,ch-gy);ctx.fillStyle="#8ecf5a";ctx.fillRect(px,gy,s+1,.3*s)}
    obs.forEach(o=>{const px=X(o.x);if(px<-3*s||px>cw+3*s)return;
      if(o.k=="gap"){ctx.fillStyle="#4a2d14";ctx.fillRect(px,gy,o.w*s,ch-gy)}
      if(o.k=="rock"&&!o.done){ctx.fillStyle="#8a8f99";ctx.beginPath();ctx.ellipse(px,gy-.4*s,.7*s,.55*s,0,Math.PI,0);ctx.fill();ctx.fillStyle="#a9aeb8";ctx.beginPath();ctx.ellipse(px-.2*s,gy-.6*s,.25*s,.15*s,0,0,7);ctx.fill()}
      if(o.k=="bird"&&!o.done){const by=gy-1.7*s+Math.sin(anim*6)*.15*s;ctx.fillStyle="#3b6fd6";ctx.beginPath();ctx.ellipse(px,by,.5*s,.32*s,0,0,7);ctx.fill();ctx.fillStyle="#ffb000";ctx.beginPath();ctx.moveTo(px-.5*s,by);ctx.lineTo(px-.85*s,by+.08*s);ctx.lineTo(px-.5*s,by+.15*s);ctx.fill();
        ctx.fillStyle="#2a56b0";ctx.beginPath();ctx.ellipse(px+.05*s,by-.2*s*Math.sin(anim*14),.35*s,.12*s,0,0,7);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(px-.25*s,by-.08*s,.09*s,0,7);ctx.fill()}
      if(o.k=="pad"){ctx.fillStyle=o.done?"#ffd36b":"#ffcc00";ctx.fillRect(px-.6*s,gy-.12*s,1.2*s,.12*s);ctx.fillStyle="#e85d04";for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(px-.4*s+i*.45*s,gy-.5*s);ctx.lineTo(px-.1*s+i*.45*s,gy-.3*s);ctx.lineTo(px-.4*s+i*.45*s,gy-.1*s);ctx.fill()}}
      if(o.k=="spring"){ctx.strokeStyle="#666";ctx.lineWidth=.08*s;ctx.beginPath();for(let i=0;i<5;i++){ctx.lineTo(px+(i%2?.25:-.25)*s,gy-i*.14*s)}ctx.stroke();ctx.fillStyle="#e63946";ctx.fillRect(px-.4*s,gy-.75*s,.8*s,.15*s)}});
    gemL.forEach(g=>{if(g.got)return;const px=X(g.x),py=Y(g.y)+Math.sin(anim*5+g.x)*.08*s;if(px<-s||px>cw+s)return;ctx.fillStyle="#3ee0d0";ctx.beginPath();ctx.moveTo(px,py-.32*s);ctx.lineTo(px+.26*s,py);ctx.lineTo(px,py+.32*s);ctx.lineTo(px-.26*s,py);ctx.fill();ctx.fillStyle="#bffaf3";ctx.beginPath();ctx.moveTo(px,py-.32*s);ctx.lineTo(px+.1*s,py-.05*s);ctx.lineTo(px-.1*s,py-.05*s);ctx.fill()});
    if(boost>0){ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=.06*s;for(let i=0;i<6;i++){const ly=gy-(.3+i*.35)*s;ctx.beginPath();ctx.moveTo(ox-(1+((anim*20+i)%3))*s,ly);ctx.lineTo(ox-.4*s,ly);ctx.stroke()}}
    if(!(hitT>0&&Math.floor(anim*12)%2)){const px=ox+2*s,py=Y(pl.y),sl=slideT>0,run=pl.on?Math.sin(anim*v*1.6):.6;ctx.save();ctx.translate(px,py);
      const bw=sl?1.5*s:1.25*s,bh=sl?.45*s:.6*s,by=sl?-.4*s:-.85*s;
      ctx.strokeStyle="#e8a33d";ctx.lineWidth=.14*s;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-bw*.45,by);ctx.quadraticCurveTo(-bw*.9,by-.5*s,-bw*.75,by-.8*s);ctx.stroke();
      if(!sl){ctx.strokeStyle="#e0952c";ctx.lineWidth=.16*s;[[-.35,1],[.35,-1]].forEach(([lx,ph])=>{ctx.beginPath();ctx.moveTo(lx*s,by+.15*s);ctx.lineTo(lx*s+run*ph*.35*s,-.05*s);ctx.stroke()})}
      ctx.fillStyle="#f6b642";ctx.beginPath();ctx.ellipse(0,by,bw/2,bh/2,0,0,7);ctx.fill();
      ctx.fillStyle="#3b2a1a";[[-.3,-.05],[0,.08],[.25,-.08],[-.1,-.12],[.35,.1]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*s,by+b*s,.06*s,0,7);ctx.fill()});
      const hx=bw/2+.1*s,hy=by-.25*s;ctx.fillStyle="#f6b642";ctx.beginPath();ctx.arc(hx,hy,.36*s,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(hx-.25*s,hy-.25*s);ctx.lineTo(hx-.2*s,hy-.5*s);ctx.lineTo(hx-.05*s,hy-.3*s);ctx.fill();ctx.beginPath();ctx.moveTo(hx+.1*s,hy-.3*s);ctx.lineTo(hx+.2*s,hy-.52*s);ctx.lineTo(hx+.3*s,hy-.25*s);ctx.fill();
      ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(hx+.2*s,hy+.12*s,.17*s,.12*s,0,0,7);ctx.fill();ctx.fillStyle="#222";ctx.beginPath();ctx.arc(hx+.34*s,hy+.08*s,.05*s,0,7);ctx.fill();
      ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(hx+.08*s,hy-.08*s,.11*s,0,7);ctx.fill();ctx.fillStyle="#1d2b3a";ctx.beginPath();ctx.arc(hx+.11*s,hy-.08*s,.06*s,0,7);ctx.fill();
      ctx.strokeStyle="#3b2a1a";ctx.lineWidth=.04*s;ctx.beginPath();ctx.moveTo(hx+.02*s,hy+.02*s);ctx.lineTo(hx+.05*s,hy+.2*s);ctx.stroke();
      ctx.fillStyle="#e63946";ctx.fillRect(hx-.35*s,hy+.25*s,.45*s,.1*s);
      ctx.restore()}}
  loop(step);
}
/* ---------------- luta no tatami (cartoon, pontos) ---------------- */
function jitsu(){
  const t=TX[L],J=t.jj;
  open(`${t.you} 0 – 0 ${t.cpu}`,`<div class="jjb" id="jjb"></div>`);
  let pos="pe",sc=[0,0],time=180,started=false,over=false,anim=0,bar=null,threat=null,cool=2.5,fx=null,belt=["#fff","#2a7de1"];
  /* técnicas: [id, pontos, próxima posição, dificuldade(largura da zona)] ; fin = finalização */
  const MY={pe:[["queda",2,"gc",.32],["puxar",0,"gb",.5]],gc:[["passar",3,"lado",.28]],gb:[["raspa",2,"gc",.3],["costas",4,"costas",.24],["triang","fin",0,.17]],
    lado:[["montar",4,"mont",.28],["kimura","fin",0,.18]],mont:[["armlock","fin",0,.2]],costas:[["mata","fin",0,.2]],
    lado_b:[["fugir",0,"gb",.3]],mont_b:[["fugir",0,"gb",.24]],costas_b:[["fugir",0,"gb",.22]]};
  const THEIR={pe:[["queda",2,"gb"]],gb:[["passar",3,"lado_b"]],gc:[["raspa",2,"gb"],["triang","fin"]],lado_b:[["montar",4,"mont_b"],["kimura","fin"]],mont_b:[["armlock","fin"]],costas_b:[["mata","fin"]],
    lado:[["fugir",0,"gc"]],mont:[["fugir",0,"gc"]],costas:[["fugir",0,"gc"]]};
  const score=()=>{$("#asc").textContent=`${t.you} ${sc[0]} – ${sc[1]} ${t.cpu}`};
  function buttons(){const b=$("#jjb");if(!b)return;
    if(bar||over||!started){b.innerHTML=bar?`<button class="b big now" data-k="now">${J.now}</button>`:"";bindK(b);return}
    if(threat){b.innerHTML=`<button class="b big now def" data-k="now">🛡️ ${J.def}</button>`;bindK(b);return}
    b.innerHTML=(MY[pos]||[]).map(m=>`<button class="b sm jt" data-tech="${m[0]}">${J.t[m[0]]}${m[1]=="fin"?" 🏆":m[1]?` +${m[1]}`:""}</button>`).join("");
    b.querySelectorAll("[data-tech]").forEach(x=>x.onpointerdown=e=>{e.preventDefault();const m=MY[pos].find(q=>q[0]==x.dataset.tech);bar={m,p:0,d:1,zone:m[3],c:.25+Math.random()*.5,by:"me"};chime([660]);buttons()})}
  function bindK(b){b.querySelectorAll("[data-k]").forEach(x=>x.onpointerdown=e=>{e.preventDefault();keys.now=true})}
  function finish(win){over=true;const r=win===null?(sc[0]>sc[1]?"win":sc[0]==sc[1]?"draw":"lose"):(win?"win":"lose");
    chime(r=="win"?[523,659,784,1046]:[392,330]);msg(win===null?t.time:(win?J.tapW:J.tapL),`${t.you} ${sc[0]} – ${sc[1]} ${t.cpu}<br>${t[r]}`,t.back).querySelector("#amb").onclick=()=>close({kind:"jitsu",result:r,score:sc});buttons()}
  function apply(m,who){const pts=m[1];
    if(pts=="fin"){fx={txt:who?J.tapL:J.tapW,t:1.5};setTimeout(()=>finish(!who),900);return}
    if(pts)sc[who]+=pts;score();pos=m[2];fx={txt:`${J.t[m[0]]}${pts?" +"+pts:""}`,t:1.3,who}}
  msg("🥋",J.help,t.start).querySelector("#amb").onclick=()=>{started=true;msg();buttons()};
  function step(dt){anim+=dt;if(fx){fx.t-=dt;if(fx.t<=0)fx=null}
    if(!started||over){draw();return}
    time-=dt;$("#atm").textContent=fmt(time);if(time<=0){finish(null);draw();return}
    if(bar){bar.p+=bar.d*dt*(bar.by=="me"?1.25:1.5);if(bar.p>1){bar.p=1;bar.d=-1}if(bar.p<0){bar.p=0;bar.d=1}
      if(keys.now||keys[" "]){keys.now=keys[" "]=false;const ok=Math.abs(bar.p-bar.c)<bar.zone/2;
        if(bar.by=="me"){if(ok){chime([784,988]);apply(bar.m,0)}else{chime([300]);fx={txt:J.miss,t:1}}}
        else{if(ok){chime([700,900]);fx={txt:J.blocked,t:1.2}}else{apply(threat,1)}threat=null}
        bar=null;cool=1.6+Math.random()*1.5;buttons()}
      else if(bar.by=="cpu"){bar.left-=dt;if(bar.left<=0){apply(threat,1);threat=null;bar=null;cool=2;buttons()}}}
    else{cool-=dt;if(cool<=0&&!threat){const opts=THEIR[pos]||[];if(opts.length&&Math.random()<.75){threat=rnd2(opts);bar={by:"cpu",p:0,d:1,zone:threat[1]=="fin"?.3:.34,c:.3+Math.random()*.4,left:2.6};fx={txt:"⚠️ "+J.t[threat[0]]+"!",t:1.6};chime([440,440])}cool=3+Math.random()*2.5;buttons()}}
    draw()}
  const rnd2=a=>a[Math.floor(Math.random()*a.length)];
  function kid(x,y,a,col,face,flip){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(flip?-1:1,1);const u=sz;
    ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-.35*u,-1.5*u,.7*u,1.05*u,.18*u);ctx.fill();
    ctx.fillStyle=col==="#ffffff"?"#2b2d42":"#ffffff";ctx.fillRect(-.36*u,-.75*u,.72*u,.12*u);
    ctx.strokeStyle=col;ctx.lineWidth=.22*u;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-.18*u,-.5*u);ctx.lineTo(-.22*u,0);ctx.moveTo(.18*u,-.5*u);ctx.lineTo(.22*u,0);ctx.moveTo(-.3*u,-1.35*u);ctx.lineTo(-.55*u,-.85*u);ctx.moveTo(.3*u,-1.35*u);ctx.lineTo(.6*u,-1.1*u);ctx.stroke();
    ctx.fillStyle="#f2c7a5";ctx.beginPath();ctx.arc(0,-1.8*u,.32*u,0,7);ctx.fill();ctx.fillStyle=face;ctx.beginPath();ctx.arc(0,-1.92*u,.3*u,Math.PI,0);ctx.fill();
    ctx.fillStyle="#222";ctx.beginPath();ctx.arc(.1*u,-1.8*u,.04*u,0,7);ctx.arc(.22*u,-1.8*u,.04*u,0,7);ctx.fill();ctx.strokeStyle="#222";ctx.lineWidth=.03*u;ctx.beginPath();ctx.arc(.16*u,-1.7*u,.07*u,.2,Math.PI-.2);ctx.stroke();
    ctx.restore()}
  let sz=40;
  function draw(){const cw=cv.width,ch=cv.height;sz=Math.min(cw,ch)/5.5;const fy=ch*(ch>cw?.55:.7),cx=cw/2;
    ctx.fillStyle="#1d2b3a";ctx.fillRect(0,0,cw,ch);ctx.fillStyle="#2f9e6e";ctx.fillRect(0,fy-sz*.2,cw,ch);ctx.fillStyle="#e9c46a";ctx.fillRect(cw*.08,fy-sz*.2,cw*.84,sz*2.4);ctx.fillStyle="#f4d58d";ctx.fillRect(cw*.12,fy,cw*.76,sz*1.8);
    const me="#ffffff",op="#2a7de1",b=Math.sin(anim*3)*.04,u=sz;
    const P={pe:()=>{kid(cx-1.1*u,fy+b*u,0,me,"#3b2a1a",false);kid(cx+1.1*u,fy-b*u,0,op,"#111",true)},
      gc:()=>{kid(cx+.3*u,fy+.6*u,-1.45,op,"#111",true);kid(cx-.6*u,fy+.3*u,.5,me,"#3b2a1a",false)},
      gb:()=>{kid(cx-.3*u,fy+.6*u,1.45,me,"#3b2a1a",false);kid(cx+.6*u,fy+.3*u,-.5,op,"#111",true)},
      lado:()=>{kid(cx,fy+.7*u,-1.5,op,"#111",true);kid(cx-.2*u,fy+.1*u,1.2,me,"#3b2a1a",false)},
      lado_b:()=>{kid(cx,fy+.7*u,1.5,me,"#3b2a1a",false);kid(cx+.2*u,fy+.1*u,-1.2,op,"#111",true)},
      mont:()=>{kid(cx,fy+.7*u,-1.55,op,"#111",true);kid(cx+.1*u,fy+.25*u,.15,me,"#3b2a1a",false)},
      mont_b:()=>{kid(cx,fy+.7*u,1.55,me,"#3b2a1a",false);kid(cx-.1*u,fy+.25*u,-.15,op,"#111",true)},
      costas:()=>{kid(cx+.2*u,fy+.4*u,-.35,op,"#111",true);kid(cx-.25*u,fy+.45*u,-.35,me,"#3b2a1a",false)},
      costas_b:()=>{kid(cx-.2*u,fy+.4*u,.35,me,"#3b2a1a",false);kid(cx+.25*u,fy+.45*u,.35,op,"#111",true)}};
    (P[pos]||P.pe)();
    ctx.fillStyle="#fff";ctx.font=`800 ${sz*.42}px Nunito,sans-serif`;ctx.textAlign="center";ctx.fillText(J.p[pos]||"",cx,sz*.9);
    if(bar){const bw=cw*.7,bx=cx-bw/2,byy=sz*1.4;ctx.fillStyle="rgba(255,255,255,.25)";ctx.fillRect(bx,byy,bw,sz*.4);ctx.fillStyle=bar.by=="me"?"#1fae5b":"#ffb000";ctx.fillRect(bx+bw*(bar.c-bar.zone/2),byy,bw*bar.zone,sz*.4);
      ctx.fillStyle="#fff";ctx.fillRect(bx+bw*bar.p-sz*.06,byy-sz*.15,sz*.12,sz*.7)}
    if(fx){ctx.fillStyle=fx.who?"#ffb3b3":"#ffe14d";ctx.font=`900 ${sz*.6}px Nunito,sans-serif`;ctx.fillText(fx.txt,cx,fy-sz*2.6-(1.5-fx.t)*sz*.4)}}
  loop(step);
}
/* ---------------- boxe no ringue (cartoon, por pontos) ---------------- */
function boxe(){
  const t=TX[L],B=t.bx;
  open(`${t.you} 0 – 0 ${t.cpu}`,`<div class="acts"><button class="b sm pa" data-k="dodge">${B.dodge}</button><button class="b sm cr" data-k="block">${B.block}</button><button class="b sm fi" data-k="jab">${B.jab}</button><button class="b big" data-k="hook">${B.hook}</button></div>`);
  let sc=[0,0],round=1,rt=45,brk=0,started=false,over=false,anim=0,fx=[],st=100;
  const me={a:"idle",t:0,bonus:0},op={a:"idle",t:2,guard:false,hit:0};
  const say=(txt,col)=>fx.push({txt,col:col||"#ffe14d",t:1.1});
  const score=()=>{$("#asc").textContent=`${t.you} ${sc[0]} – ${sc[1]} ${t.cpu}`;$("#atm").textContent=`${B.round} ${round} · ${Math.ceil(rt)}`};
  msg("🥊",B.help,t.start).querySelector("#amb").onclick=()=>{started=true;msg()};
  function end(){over=true;const r=sc[0]>sc[1]?"win":sc[0]==sc[1]?"draw":"lose";chime(r=="win"?[523,659,784,1046]:[392,330]);
    msg(B.final,`${t.you} ${sc[0]} – ${sc[1]} ${t.cpu}<br>${t[r]}`,t.back).querySelector("#amb").onclick=()=>close({kind:"boxe",result:r,score:sc})}
  function step(dt){anim+=dt;fx.forEach(f=>f.t-=dt);fx=fx.filter(f=>f.t>0);
    if(!started||over){draw();return}
    if(brk>0){brk-=dt;if(brk<=0){msg();round++;rt=45}draw();return}
    rt-=dt;score();
    if(rt<=0){if(round>=3){end();draw();return}brk=3;msg(`${B.round} ${round+1}`,`${t.you} ${sc[0]} – ${sc[1]} ${t.cpu}`);chime([880,880]);me.a="idle";op.a="idle";op.t=2;draw();return}
    st=Math.min(100,st+dt*14);
    me.t-=dt;if(me.t<=0&&me.a!="idle"&&me.a!="block")me.a="idle";
    if(keys.block)me.a="block";else if(me.a=="block")me.a="idle";
    if(me.a=="idle"){
      if(keys.jab||keys.j||keys[" "]){keys.jab=keys.j=keys[" "]=false;if(st>=12){st-=12;me.a="jab";me.t=.25;punch(1)}else say(B.tired,"#ff9b9b")}
      else if(keys.hook||keys.h){keys.hook=keys.h=false;if(st>=25){st-=25;me.a="hook";me.t=.45;setTimeout(()=>{if(!over)punch(2)},180)}else say(B.tired,"#ff9b9b")}
      else if(keys.dodge||keys.arrowleft){keys.dodge=keys.arrowleft=false;me.a="dodge";me.t=.45}}
    op.t-=dt;op.hit=Math.max(0,op.hit-dt);
    if(op.a=="idle"&&op.t<=0){if(Math.random()<.35){op.guard=!op.guard;op.t=.8+Math.random()}else{op.a="wind";op.t=.75-Math.min(.25,(round-1)*.1);op.big=Math.random()<.35}}
    else if(op.a=="wind"&&op.t<=0){op.a="punch";op.t=.22;
      if(me.a=="dodge"){say(B.dodged,"#9bf6ff");me.bonus=1.2;op.a="off";op.t=.9;chime([700])}
      else if(me.a=="block"&&!op.big){say(B.blocked,"#9bf6ff");op.a="off";op.t=.6;chime([500])}
      else{sc[1]+=op.big?2:1;say(op.big?"−2":"−1","#ff9b9b");chime([260]);score()}}
    else if((op.a=="punch"||op.a=="off"||op.a=="ouch")&&op.t<=0){op.a="idle";op.t=.6+Math.random()*1.2}
    me.bonus=Math.max(0,me.bonus-dt);draw()}
  function punch(p){if(over||brk>0)return;
    if(op.a=="wind"){sc[0]+=p+1;say(`${B.counter} +${p+1}`);op.a="ouch";op.t=.6;chime([988,1318]);score();return}
    if(op.guard&&op.a=="idle"&&!(me.bonus>0)&&!(p==2&&Math.random()<.35)){say(B.guarded,"#cccccc");chime([400]);return}
    const pts=p*(me.bonus>0?2:1);sc[0]+=pts;say(`+${pts}`);op.a="ouch";op.t=.4;op.hit=.3;chime([880,1175]);score()}
  function boxer(x,y,u,col,skin,flip,state){ctx.save();ctx.translate(x,y);ctx.scale(flip?-1:1,1);
    const lean=state=="dodge"?-.5:state=="ouch"?.25:0,bob=Math.sin(anim*5)*.05*u;ctx.translate(lean*u,bob);
    ctx.fillStyle="#333";ctx.fillRect(-.35*u,-.9*u,.25*u,.9*u);ctx.fillRect(.1*u,-.9*u,.25*u,.9*u);
    ctx.fillStyle=col;ctx.fillRect(-.42*u,-1.25*u,.84*u,.45*u);
    ctx.fillStyle=skin;ctx.beginPath();ctx.roundRect(-.38*u,-2.15*u,.76*u,.95*u,.25*u);ctx.fill();
    ctx.beginPath();ctx.arc(0,-2.5*u,.38*u,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-2.6*u,.4*u,Math.PI*1.05,Math.PI*1.95);ctx.fill();
    ctx.fillStyle="#222";ctx.beginPath();ctx.arc(.13*u,-2.48*u,.05*u,0,7);ctx.arc(.28*u,-2.48*u,.05*u,0,7);ctx.fill();
    ctx.strokeStyle="#222";ctx.lineWidth=.04*u;ctx.beginPath();state=="ouch"?ctx.arc(.2*u,-2.28*u,.07*u,Math.PI+.3,-.3):ctx.arc(.2*u,-2.35*u,.08*u,.3,Math.PI-.3);ctx.stroke();
    const glove=(gx,gy)=>{ctx.fillStyle="#e63946";ctx.beginPath();ctx.arc(gx,gy,.26*u,0,7);ctx.fill();ctx.fillStyle="#ff6b75";ctx.beginPath();ctx.arc(gx-.06*u,gy-.08*u,.1*u,0,7);ctx.fill()};
    let g1=[.45*u,-2.05*u],g2=[.25*u,-1.75*u];
    if(state=="block")g1=[.42*u,-2.45*u],g2=[.3*u,-2.2*u];
    if(state=="jab"||state=="punch")g1=[1.3*u,-2.05*u];
    if(state=="hook")g2=[1.1*u,-2.3*u];
    if(state=="wind")g1=[-.1*u,-2.2*u];
    ctx.strokeStyle=skin;ctx.lineWidth=.2*u;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(.2*u,-1.95*u);ctx.lineTo(g1[0],g1[1]);ctx.moveTo(.1*u,-1.7*u);ctx.lineTo(g2[0],g2[1]);ctx.stroke();glove(g1[0],g1[1]);glove(g2[0],g2[1]);
    ctx.restore()}
  function draw(){const cw=cv.width,ch=cv.height,u=Math.min(cw/7,ch/7.5),fy=ch*(ch>cw?.6:.78),cx=cw/2;
    ctx.fillStyle="#141a2e";ctx.fillRect(0,0,cw,ch);for(let i=0;i<40;i++){ctx.fillStyle=["#ff6b6b","#ffd166","#4d96ff","#fff"][i%4];ctx.beginPath();ctx.arc((i*97%cw),(i*53%(fy*.45))+u*.3,u*.08,0,7);ctx.fill()}
    ctx.fillStyle="#2a7de1";ctx.fillRect(cw*.05,fy,cw*.9,u*.5);ctx.fillStyle="#1d4f9c";ctx.fillRect(cw*.05,fy+u*.5,cw*.9,ch);
    ["#ff4d6d","#fff","#4d96ff"].forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=u*.06;ctx.beginPath();ctx.moveTo(cw*.05,fy-(i+1)*u*.75);ctx.lineTo(cw*.95,fy-(i+1)*u*.75);ctx.stroke()});
    ctx.fillStyle="#ccc";ctx.fillRect(cw*.05-u*.1,fy-u*2.5,u*.2,u*2.5);ctx.fillRect(cw*.95-u*.1,fy-u*2.5,u*.2,u*2.5);
    boxer(cx-1.2*u,fy+.1*u,u,"#1fae5b","#f2c7a5",false,me.a=="idle"?"":me.a);
    boxer(cx+1.2*u,fy+.1*u,u,"#9b5de5","#c68a5e",true,op.a=="idle"?(op.guard?"block":""):op.a);
    if(op.a=="wind"){ctx.fillStyle="#ffe14d";ctx.font=`900 ${u*.8}px Nunito,sans-serif`;ctx.textAlign="center";ctx.fillText("❗",cx+1.2*u,fy-3.4*u)}
    ctx.fillStyle="rgba(255,255,255,.2)";ctx.fillRect(cw*.06,u*.2,cw*.3,u*.18);ctx.fillStyle=st>25?"#1fae5b":"#ff6b6b";ctx.fillRect(cw*.06,u*.2,cw*.3*st/100,u*.18);
    ctx.fillStyle="#fff";ctx.font=`700 ${u*.2}px Nunito,sans-serif`;ctx.textAlign="left";ctx.fillText("⚡ "+B.energy,cw*.06,u*.62);
    fx.forEach((f,i)=>{ctx.fillStyle=f.col;ctx.font=`900 ${u*.5}px Nunito,sans-serif`;ctx.textAlign="center";ctx.fillText(f.txt,cx,fy-3.6*u-(1.1-f.t)*u*.6-i*u*.5)})}
  loop(step);
}
/* ---------------- Arena das Tintas: original cartoon paint battle with collectable heroes ---------------- */
const AX={
 pt:{title:"Arena das Tintas",play:"Jogar",open:"Abrir baú",noBox:"Ainda não tens baús. Acaba lições e missões para ganhar!",lvUp:"Subir nível",max:"Nível máximo",road:"Caminho dos troféus",miss:"Missões do dia",heroes:"Os teus heróis",lock:"Bloqueado",pick:"Escolher",sel:"Escolhido",need:"Precisas de mais euros!",needPP:"Precisas de mais pontos de força",pp:"Pontos de força",shoot:"Atirar",sup:"Super",you:"Tu",lv:"Nível",
  help:"Apanha as estrelas ⭐ do meio! Molha os adversários com tinta para eles largarem as estrelas. A equipa que guardar 10 estrelas durante 10 segundos ganha! Arrasta o círculo para andar, toca em Atirar (aponta sozinho) e em Super quando brilhar.",
  win:"Vitória!",lose:"Derrota… tenta outra vez!",draw:"Empate!",hold:"Aguentem!",soak:"Encharcado!",newH:"Novo herói!",got:"Ganhaste:",claim:"Receber",m:["Ganha 2 batalhas na Arena","Acerta 20 respostas nas lições","Lê um livro até ao fim"],rar:["Comum","Raro","Épico","Lendário"],
  tip:"Cada lição acabada dá 1 baú 🎁 e as missões do dia também!",team:["Azuis","Vermelhos"],back:"Voltar",tr:"troféus",boxes:"baús",tap:"Toca no baú!",unlock:"Desbloqueia aos",
  H:{pingo:["Pingo","Gota corajosa com regador. Bom em tudo.","Onda: 7 jatos de tinta de uma vez"],bolhas:["Bolhas","Polvo que atira bolhas grandes e lentas.","Bolha de cura: dá vida à equipa"],faisca:["Faísca","Raposa muito rápida com 3 jatos curtos.","Corrida: dispara-se para a frente"],rocha:["Rocha","Tartaruga forte. Aguenta muita tinta!","Carapaça: quase não se molha"],neve:["Neve","Pinguim com bolas de neve que abrandam.","Gelo: abranda quem está perto"],arco:["Arco","Dinossauro que acerta muito longe.","Chuva de tinta sobre o adversário"],cometa:["Cometa","Robô com jatos duplos.","Foguete de tinta gigante"]}},
 en:{title:"Paint Arena",play:"Play",open:"Open chest",noBox:"No chests yet. Finish lessons and missions to earn some!",lvUp:"Level up",max:"Max level",road:"Trophy road",miss:"Daily missions",heroes:"Your heroes",lock:"Locked",pick:"Pick",sel:"Picked",need:"You need more euros!",needPP:"You need more power points",pp:"Power points",shoot:"Shoot",sup:"Super",you:"You",lv:"Level",
  help:"Grab the stars ⭐ from the middle! Splash your rivals with paint so they drop their stars. The team that keeps 10 stars for 10 seconds wins! Drag the circle to move, tap Shoot (it aims for you) and Super when it glows.",
  win:"Victory!",lose:"Defeat… try again!",draw:"Draw!",hold:"Hold on!",soak:"Soaked!",newH:"New hero!",got:"You got:",claim:"Claim",m:["Win 2 Arena battles","Get 20 answers right in lessons","Read a book to the end"],rar:["Common","Rare","Epic","Legendary"],
  tip:"Every finished lesson gives 1 chest 🎁 and so do the daily missions!",team:["Blues","Reds"],back:"Back",tr:"trophies",boxes:"chests",tap:"Tap the chest!",unlock:"Unlocks at",
  H:{pingo:["Drip","Brave water drop with a watering can. Good at everything.","Wave: 7 paint jets at once"],bolhas:["Bubbles","Octopus that throws big, slow bubbles.","Healing bubble: gives the team health"],faisca:["Sparky","Super fast fox with 3 short jets.","Dash: zooms forward"],rocha:["Rocky","Strong turtle. Takes lots of paint!","Shell: hardly gets wet"],neve:["Snowy","Penguin with snowballs that slow rivals.","Freeze: slows everyone nearby"],arco:["Archie","Dinosaur who hits from far away.","Paint rain on a rival"],cometa:["Comet","Robot with double jets.","Giant paint rocket"]}}};
const HEROES=[
 {id:"pingo",c:"#2a9df4",r:0,hp:100,sp:7.4,dm:22,rg:9,rt:.5,n:1,spr:0,ps:22,pr:.45,sup:"fan"},
 {id:"bolhas",c:"#ff5fa2",r:0,hp:95,sp:7,dm:32,rg:7.5,rt:.75,n:1,spr:0,ps:13,pr:.8,sup:"heal"},
 {id:"faisca",c:"#ffc83d",r:1,hp:80,sp:9.3,dm:10,rg:6.5,rt:.3,n:3,spr:.28,ps:24,pr:.35,sup:"dash"},
 {id:"rocha",c:"#1fae5b",r:1,hp:170,sp:6.4,dm:13,rg:4.8,rt:.45,n:5,spr:.55,ps:20,pr:.38,sup:"shield"},
 {id:"neve",c:"#7fd4ff",r:2,hp:95,sp:7.2,dm:18,rg:8,rt:.5,n:1,spr:0,ps:20,pr:.5,slow:1,sup:"freeze"},
 {id:"arco",c:"#9b5de5",r:2,hp:75,sp:7,dm:42,rg:13,rt:.95,n:1,spr:0,ps:34,pr:.4,sup:"rain"},
 {id:"cometa",c:"#ff7a3d",r:3,hp:120,sp:7.7,dm:19,rg:8.5,rt:.45,n:2,spr:.14,ps:24,pr:.42,sup:"rocket"}];
const HBY=id=>HEROES.find(h=>h.id==id)||HEROES[0];
const RAR=["#9aa5b1","#2a9df4","#9b5de5","#ffb000"];
const ROAD=[[10,"box",1],[25,"hero","bolhas"],[50,"box",2],[80,"hero","faisca"],[110,"eur",5],[150,"hero","rocha"],[200,"box",3],[260,"hero","neve"],[330,"box",3],[400,"hero","arco"],[500,"eur",10],[600,"box",5],[750,"hero","cometa"],[1000,"box",8]];
const PPN=[0,20,35,55,85,130,200],EUN=[0,2,4,6,8,10,12],MAXLV=7;
const lvMul=lv=>1+.08*(lv-1);
const dayKey=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function brFix(S){S.h=S.h||{};if(!S.h.pingo)S.h.pingo={lv:1,tr:0,pp:0};if(!S.h[S.sel])S.sel="pingo";S.box=S.box|0;S.road=S.road||[];
  if(!S.day||S.day.d!==dayKey())S.day={d:dayKey(),w:0,c:0,b:0,got:[]};return S}
const trophies=S=>Object.values(S.h).reduce((a,h)=>a+(h.tr|0),0);
/* cartoon hero drawing: body in its colour, big eyes, one feature per hero */
function drawHero(g,id,x,y,r,o){o=o||{};const h=HBY(id),c=o.wet?o.wet:h.c,t=o.t||0,b=Math.sin(t*9)*r*.06*(o.mv?1:0);
  g.save();g.translate(x,y+b);
  g.fillStyle="rgba(0,0,0,.22)";g.beginPath();g.ellipse(0,r*.95-b,r*.9,r*.3,0,0,7);g.fill();
  if(o.ring){g.strokeStyle=o.ring;g.lineWidth=r*.16;g.beginPath();g.ellipse(0,r*.95-b,r*1.05,r*.38,0,0,7);g.stroke()}
  const dark=h.id=="neve"?"#24303f":c;g.fillStyle=dark;g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=r*.08;
  if(h.id=="pingo"){g.beginPath();g.moveTo(0,-r*1.35);g.bezierCurveTo(r*.6,-r*.6,r*.95,-r*.1,r*.9,r*.25);g.arc(0,r*.25,r*.9,0,Math.PI);g.bezierCurveTo(-r*.95,-r*.1,-r*.6,-r*.6,0,-r*1.35);g.fill();g.stroke()}
  else if(h.id=="bolhas"){for(let i=0;i<5;i++){g.beginPath();g.ellipse(-r*.7+i*r*.35,r*.75,r*.16,r*.32,0,0,7);g.fill()}g.beginPath();g.ellipse(0,-r*.05,r*.92,r*.95,0,0,7);g.fill();g.stroke()}
  else if(h.id=="faisca"){g.beginPath();g.ellipse(r*.95,r*.45,r*.5,r*.22,-.6,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(r*1.3,r*.2,r*.15,0,7);g.fill();g.fillStyle=c;
    [[-1],[1]].forEach(([s])=>{g.beginPath();g.moveTo(s*r*.3,-r*.7);g.lineTo(s*r*.75,-r*1.35);g.lineTo(s*r*.85,-r*.45);g.fill()});g.beginPath();g.arc(0,0,r*.88,0,7);g.fill();g.stroke()}
  else if(h.id=="rocha"){g.fillStyle="#9be15d";g.beginPath();g.arc(0,-r*.75,r*.45,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,r*.1,r*.95,0,7);g.fill();g.stroke();
    g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=r*.07;for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(Math.cos(a)*r*.35,r*.1+Math.sin(a)*r*.35);g.lineTo(Math.cos(a)*r*.85,r*.1+Math.sin(a)*r*.85);g.stroke()}
    g.beginPath();g.arc(0,r*.1,r*.35,0,7);g.stroke()}
  else if(h.id=="neve"){g.beginPath();g.ellipse(0,0,r*.85,r*1.05,0,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.ellipse(0,r*.2,r*.58,r*.75,0,0,7);g.fill();
    g.fillStyle=c;g.fillRect(-r*.7,-r*.15,r*1.4,r*.22);g.fillStyle="#ff9f1c";g.beginPath();g.moveTo(-r*.15,-r*.3);g.lineTo(r*.15,-r*.3);g.lineTo(0,-r*.1);g.fill()}
  else if(h.id=="arco"){g.fillStyle="#ffc83d";for(let i=0;i<4;i++){g.beginPath();g.moveTo(-r*.5+i*r*.33,-r*.75);g.lineTo(-r*.35+i*r*.33,-r*1.2);g.lineTo(-r*.2+i*r*.33,-r*.75);g.fill()}
    g.fillStyle=c;g.beginPath();g.ellipse(0,0,r*.9,r*.95,0,0,7);g.fill();g.stroke();g.fillStyle="rgba(255,255,255,.3)";g.beginPath();g.ellipse(0,r*.4,r*.5,r*.4,0,0,7);g.fill()}
  else{g.strokeStyle="#555";g.lineWidth=r*.1;g.beginPath();g.moveTo(0,-r*.8);g.lineTo(0,-r*1.3);g.stroke();g.fillStyle="#ffe14d";g.beginPath();g.arc(0,-r*1.35,r*.16,0,7);g.fill();
    g.fillStyle=c;g.beginPath();g.roundRect(-r*.9,-r*.85,r*1.8,r*1.75,r*.35);g.fill();g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=r*.08;g.stroke();g.fillStyle="#24303f";g.beginPath();g.roundRect(-r*.68,-r*.6,r*1.36,r*.7,r*.2);g.fill()}
  // face
  const ey=h.id=="neve"?-r*.5:h.id=="cometa"?-r*.25:h.id=="rocha"?-r*.8:-r*.15,es=h.id=="rocha"?.6:1,lx=(o.fx||0)*r*.08;
  if(o.wet&&o.soak){g.strokeStyle="#222";g.lineWidth=r*.1;[-1,1].forEach(s=>{g.beginPath();g.moveTo(s*r*.32-r*.12*es,ey-r*.12*es);g.lineTo(s*r*.32+r*.12*es,ey+r*.12*es);g.moveTo(s*r*.32+r*.12*es,ey-r*.12*es);g.lineTo(s*r*.32-r*.12*es,ey+r*.12*es);g.stroke()})}
  else{[-1,1].forEach(s=>{g.fillStyle=h.id=="cometa"?"#7ff7ff":"#fff";g.beginPath();g.ellipse(s*r*.32*es,ey,r*.22*es,r*.27*es,0,0,7);g.fill();g.fillStyle="#222";g.beginPath();g.arc(s*r*.32*es+lx,ey+r*.04,r*.11*es,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(s*r*.32*es+lx-r*.04,ey-r*.03,r*.04*es,0,7);g.fill()});
    if(h.id!="neve"&&h.id!="cometa"){g.strokeStyle="#222";g.lineWidth=r*.07;g.beginPath();g.arc(0,ey+r*.3*es,r*.18*es,.2,Math.PI-.2);g.stroke()}}
  if(h.id=="pingo"&&!o.wet){g.fillStyle="#ffc83d";g.save();g.translate(r*.95,r*.3);g.rotate(-.3);g.fillRect(-r*.2,-r*.15,r*.5,r*.35);g.fillRect(r*.25,-r*.3,r*.35,r*.12);g.restore()}
  if(o.shield){g.strokeStyle="rgba(127,212,255,.9)";g.lineWidth=r*.12;g.beginPath();g.arc(0,0,r*1.35,0,7);g.stroke()}
  g.restore()}
function heroThumb(id,size,o){const cv=document.createElement("canvas");cv.width=cv.height=size*2;const g=cv.getContext("2d");drawHero(g,id,size,size*1.1,size*.55,o);return cv.toDataURL()}

/* ---- the match ---- */
function arenaMatch(S,heroId){
  const A=AX[L],W=30,H=42,me=S.h[heroId];
  open(`⭐ 0 – 0`,`<div class="joy" aria-label="joystick"><i></i></div><div class="acts"><button class="b sm cr" data-k="sup" id="asup">${A.sup}</button><button class="b big" data-k="shoot">${A.shoot}</button></div>`);
  $("#atm").textContent="2:00";
  const WALLS=[];[[3,10.5,7,1.4],[20,10.5,7,1.4],[12.5,14.5,5,1.4],[0,17.5,4,1.4],[26,17.5,4,1.4],[7.5,19.8,2,2.4],[20.5,19.8,2,2.4]].forEach(([x,y,w,h])=>{WALLS.push({x,y,w,h});if(y+h<H/2-.01||y>H/2)WALLS.push({x,y:H-y-h,w,h})});
  const FS=14,floor=document.createElement("canvas");floor.width=W*FS;floor.height=H*FS;const fg=floor.getContext("2d");
  for(let i=0;i<W/2;i++)for(let j=0;j<H/2;j++){fg.fillStyle=(i+j)%2?"#f3ecdf":"#e9e0cf";fg.fillRect(i*2*FS,j*2*FS,2*FS,2*FS)}
  fg.fillStyle="rgba(42,125,225,.18)";fg.fillRect(0,(H-6)*FS,W*FS,6*FS);fg.fillStyle="rgba(232,57,43,.16)";fg.fillRect(0,0,W*FS,6*FS);
  fg.strokeStyle="rgba(255,200,61,.8)";fg.lineWidth=FS*.25;fg.setLineDash([FS*.6,FS*.4]);fg.beginPath();fg.arc(W/2*FS,H/2*FS,2.6*FS,0,7);fg.stroke();fg.setLineDash([]);
  const splat=(x,y,col,r)=>{fg.globalAlpha=.8;fg.fillStyle=col;fg.beginPath();fg.arc(x*FS,y*FS,r*FS,0,7);fg.fill();for(let i=0;i<6;i++){const a=Math.random()*7,d=r*(1+Math.random()*.9);fg.beginPath();fg.arc((x+Math.cos(a)*d)*FS,(y+Math.sin(a)*d)*FS,r*FS*(.2+Math.random()*.3),0,7);fg.fill()}fg.globalAlpha=1};
  const TEAMC=["#2a7de1","#e8392b"],NAMES=["Zeca","Bia","Rui","Lia","Tó","Nini","Gui","Mimi","Duda","Kiko"].sort(()=>Math.random()-.5);
  const owned=Object.keys(S.h),avg=Math.round(Object.values(S.h).reduce((a,h)=>a+h.lv,0)/owned.length),trT=trophies(S),skill=Math.min(1,.35+trT/900);
  const pickH=ex=>{const pool=HEROES.filter(h=>!ex.includes(h.id));return pool[Math.floor(Math.random()*pool.length)].id};
  const U=[];const mkU=(team,id,lv,i,name,pl)=>{const h=HBY(id),m=lvMul(lv);U.push({team,h,lv,name,pl,x:[10,15,20][i],y:team?3:H-3,i,hp:h.hp*m,max:h.hp*m,dm:h.dm*m,ammo:3,cd:0,sup:0,stars:0,dead:0,fx:0,fy:team?1:-1,mv:0,t:Math.random()*5,slow:0,shield:0,side:Math.random()<.5?1:-1,react:0,dash:0})};
  mkU(0,heroId,me.lv,1,A.you,true);const used=[heroId];
  [0,2].forEach((i,k)=>{const id=pickH(used);used.push(id);mkU(0,id,Math.max(1,avg),i,NAMES[k])});
  [0,1,2].forEach((i,k)=>{const id=pickH([]);mkU(1,id,Math.max(1,avg+(Math.random()<.3?1:0)),i,NAMES[k+2])});
  const P=U[0];let B=[],ST=[],FX=[],time=120,spawn=2,started=false,over=false,hold=[0,0],cam={x:W/2,y:H-8};
  msg("🎨",A.help,A.play).querySelector("#amb").onclick=()=>{started=true;msg("",`<b style="font-size:40px">${A.H[heroId][0]}</b>`);setTimeout(()=>{if(!over)msg()},900)};
  const wallHit=(x,y,r)=>x<r||y<r||x>W-r||y>H-r||WALLS.some(w=>x+r>w.x&&x-r<w.x+w.w&&y+r>w.y&&y-r<w.y+w.h);
  const inWall=(x,y)=>x<0||y<0||x>W||y>H||WALLS.some(w=>x>w.x&&x<w.x+w.w&&y>w.y&&y<w.y+w.h);
  const R=.85,alive=u=>u.dead<=0,dd=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function walk(u,dx,dy,dt){const m=Math.hypot(dx,dy);if(m<.05){u.mv=0;return}dx/=m;dy/=m;const sp=u.h.sp*(u.slow>0?.55:1)*dt*Math.min(1,m);
    let moved=false;if(!wallHit(u.x+dx*sp,u.y,R)){u.x+=dx*sp;moved=true}if(!wallHit(u.x,u.y+dy*sp,R)){u.y+=dy*sp;moved=true}
    if(!moved&&!u.pl){const px=-dy*u.side,py=dx*u.side;if(!wallHit(u.x+px*sp,u.y+py*sp,R)){u.x+=px*sp;u.y+=py*sp}else u.side*=-1}
    u.fx=dx;u.fy=dy;u.mv=1}
  function shoot(u,tx,ty){if(u.ammo<1||u.cd>0)return;u.ammo-=1;u.cd=u.h.rt*.6;const h=u.h,a0=Math.atan2(ty-u.y,tx-u.x);
    for(let k=0;k<h.n;k++){const a=a0+(h.n>1?(k/(h.n-1)-.5)*h.spr*2:0)+(u.pl?0:(Math.random()-.5)*.3*(1.2-skill));
      B.push({x:u.x+Math.cos(a)*1,y:u.y+Math.sin(a)*1,vx:Math.cos(a)*h.ps,vy:Math.sin(a)*h.ps,life:h.rg/h.ps,team:u.team,dm:u.dm,r:h.pr,c:u.h.c,o:u,slow:h.slow})}
    u.fx=Math.cos(a0);u.fy=Math.sin(a0);if(u.pl)chime([700,520])}
  function soak(v,by){v.dead=3;v.hp=0;chime(v.pl?[330,262]:[880,660]);for(let k=0;k<v.stars;k++){const a=Math.random()*7;ST.push({x:v.x,y:v.y,vx:Math.cos(a)*6,vy:Math.sin(a)*6})}v.stars=0;
    splat(v.x,v.y,by.h.c,1.4);FX.push({x:v.x,y:v.y,t:1.2,txt:A.soak})}
  function hurt(v,dm,by){if(!alive(v))return;v.hp-=dm*(v.shield>0?.3:1);by.sup=Math.min(1,by.sup+dm/260);if(v.hp<=0)soak(v,by)}
  function superGo(u){if(u.sup<1||!alive(u))return;u.sup=0;const h=u.h,en=U.filter(e=>e.team!=u.team&&alive(e)),tg=en.sort((a,b)=>dd(a,u)-dd(b,u))[0];chime([523,784,1046]);
    const ang=tg?Math.atan2(tg.y-u.y,tg.x-u.x):Math.atan2(u.fy,u.fx);
    if(h.sup=="fan")for(let k=0;k<7;k++){const a=ang+(k/6-.5)*1.1;B.push({x:u.x,y:u.y,vx:Math.cos(a)*24,vy:Math.sin(a)*24,life:.5,team:u.team,dm:u.dm*1.1,r:.55,c:h.c,o:u})}
    else if(h.sup=="heal"){U.forEach(f=>{if(f.team==u.team&&alive(f)&&dd(f,u)<7)f.hp=Math.min(f.max,f.hp+f.max*.5)});splat(u.x,u.y,"#ffb3d9",3);FX.push({x:u.x,y:u.y,t:1,txt:"💖"})}
    else if(h.sup=="dash"){u.dash=.35;u.dvx=Math.cos(ang)*26;u.dvy=Math.sin(ang)*26}
    else if(h.sup=="shield"){u.shield=4;FX.push({x:u.x,y:u.y,t:1,txt:"🛡️"})}
    else if(h.sup=="freeze"){en.forEach(e=>{if(dd(e,u)<7){e.slow=3;hurt(e,u.dm,u)}});splat(u.x,u.y,"#d6f3ff",3.2);FX.push({x:u.x,y:u.y,t:1,txt:"❄️"})}
    else if(h.sup=="rain"){const tx=tg?tg.x:u.x+u.fx*8,ty=tg?tg.y:u.y+u.fy*8;FX.push({x:tx,y:ty,t:.8,rain:1,o:u})}
    else B.push({x:u.x,y:u.y,vx:Math.cos(ang)*16,vy:Math.sin(ang)*16,life:.8,team:u.team,dm:u.dm*3.2,r:1.1,c:h.c,o:u,boom:1})}
  function bot(u,dt){const en=U.filter(e=>e.team!=u.team&&alive(e)),near=en.sort((a,b)=>dd(a,u)-dd(b,u))[0],mine=U.filter(f=>f.team==u.team).reduce((a,f)=>a+f.stars,0);
    let tx=W/2,ty=H/2;const homeY=u.team?5:H-5;
    const free=ST.slice().sort((a,b)=>dd(a,u)-dd(b,u))[0];
    if((hold[u.team]>0||mine>=8)&&u.stars>0){tx=u.x;ty=homeY}
    else if(free&&dd(free,u)<14){tx=free.x;ty=free.y}
    else if(near&&dd(near,u)<u.h.rg*1.3){const k=dd(near,u)<u.h.rg*.7?-1:1;tx=u.x+(near.x-u.x)*k+(near.y-u.y)*.4*u.side;ty=u.y+(near.y-u.y)*k-(near.x-u.x)*.4*u.side}
    else if(near&&mine<3){tx=near.x;ty=near.y}
    if(u.hp<u.max*.3&&near&&dd(near,u)<9){tx=u.x;ty=homeY}
    walk(u,tx-u.x,ty-u.y,dt);u.react-=dt;
    if(near&&dd(near,u)<u.h.rg*.95&&u.react<=0){u.react=.25+Math.random()*(1-skill)*.6;if(Math.random()<.55+skill*.4)shoot(u,near.x+near.fx*near.mv*.6,near.y+near.fy*near.mv*.6)}
    if(u.sup>=1&&near&&dd(near,u)<(u.h.sup=="heal"?20:u.h.rg)&&Math.random()<dt*2)superGo(u)}
  function end(){over=true;const s=[0,1].map(t=>U.filter(u=>u.team==t).reduce((a,u)=>a+u.stars,0)),r=hold[0]<=0&&hold[1]<=0&&s[0]==s[1]?"draw":(hold[0]<0||(hold[1]>=0&&s[0]>s[1]))?"win":"lose";
    const res=r=="win"?"win":r;chime(res=="win"?[523,659,784,1046]:[392,330]);
    msg(A[res],`⭐ ${s[0]} – ${s[1]}`,A.back).querySelector("#amb").onclick=()=>close({kind:"arena",result:res,stars:s,hero:heroId})}
  function step(dt){
    if(!started||over){draw(dt);return}
    time-=dt;$("#atm").textContent=fmt(time);
    spawn-=dt;if(spawn<=0){spawn=5;if(ST.length<8)ST.push({x:W/2,y:H/2,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5})}
    U.forEach(u=>{u.t+=dt;if(!alive(u)){u.dead-=dt;if(u.dead<=0){u.x=[10,15,20][u.i];u.y=u.team?3:H-3;u.hp=u.max;u.ammo=3}return}
      u.cd=Math.max(0,u.cd-dt);u.ammo=Math.min(3,u.ammo+dt/(u.h.rt*2.2));u.slow=Math.max(0,u.slow-dt);u.shield=Math.max(0,u.shield-dt);u.sup=Math.min(1,u.sup+dt*.012);
      if(u.dash>0){u.dash-=dt;const nx=u.x+u.dvx*dt,ny=u.y+u.dvy*dt;if(!wallHit(nx,ny,R)){u.x=nx;u.y=ny}U.forEach(e=>{if(e.team!=u.team&&alive(e)&&dd(e,u)<1.8&&!e.hitD){e.hitD=.5;hurt(e,u.dm*1.8,u)}});return}
      if(u.hitD)u.hitD=Math.max(0,u.hitD-dt);
      if(u.pl){let ix=joy.x+((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0),iy=joy.y+((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0);walk(u,ix,iy,dt);
        if(keys.shoot||keys[" "]){keys.shoot=false;keys[" "]=false;const en=U.filter(e=>e.team&&alive(e)).sort((a,b)=>dd(a,u)-dd(b,u))[0];
          if(en&&dd(en,u)<u.h.rg*1.15)shoot(u,en.x,en.y);else shoot(u,u.x+u.fx*5,u.y+u.fy*5)}
        if(keys.sup||keys.e){keys.sup=false;keys.e=false;superGo(u)}}
      else bot(u,dt);
      if(u.hp<u.max&&u.cd<=0&&u.ammo>=3)u.hp=Math.min(u.max,u.hp+u.max*.08*dt);
      for(let k=ST.length-1;k>=0;k--)if(dd(ST[k],u)<1.3){ST.splice(k,1);u.stars++;if(u.pl)chime([988,1318])}});
    ST.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.9;s.vy*=.9;s.x=Math.max(1,Math.min(W-1,s.x));s.y=Math.max(1,Math.min(H-1,s.y))});
    for(let k=B.length-1;k>=0;k--){const b=B[k];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;let gone=b.life<=0||inWall(b.x,b.y);
      if(!gone)for(const v of U)if(v.team!=b.team&&alive(v)&&dd(v,b)<R+b.r){hurt(v,b.dm,b.o);if(b.slow)v.slow=1.5;gone=true;break}
      if(gone){splat(b.x,b.y,b.c,b.boom?2.4:b.r*1.3);if(b.boom)U.forEach(v=>{if(v.team!=b.team&&alive(v)&&dd(v,b)<3)hurt(v,b.dm*.5,b.o)});B.splice(k,1)}}
    for(let k=FX.length-1;k>=0;k--){const f=FX[k];f.t-=dt;if(f.rain&&f.t<=0){splat(f.x,f.y,f.o.h.c,3);U.forEach(v=>{if(v.team!=f.o.team&&alive(v)&&Math.hypot(v.x-f.x,v.y-f.y)<3.2)hurt(v,f.o.dm*2,f.o)})}if(f.t<=0)FX.splice(k,1)}
    const s=[0,1].map(t=>U.filter(u=>u.team==t).reduce((a,u)=>a+u.stars,0));$("#asc").textContent=`⭐ ${s[0]} – ${s[1]}`;
    [0,1].forEach(t=>{const lead=s[t]>=10&&s[t]>s[1-t];if(lead){if(hold[t]<=0)hold[t]=10;hold[t]-=dt;if(hold[t]<=0){hold[t]=-1;hold[1-t]=0;end()}}else if(hold[t]>0)hold[t]=0});
    if(!over&&time<=0)end();
    const sb=$("#asup");if(sb)sb.style.boxShadow=P.sup>=1?"0 0 0 6px #ffe14d":"";if(sb)sb.style.opacity=P.sup>=1?1:.55;
    draw(dt)}
  function draw(dt){const cw=cv.width,ch=cv.height,s=Math.min(cw/Math.min(W+2,cw/ch*24),ch/24),vw=cw/s,vh=ch/s;
    const tg=alive(P)?P:{x:P.x,y:P.team?3:H-3};cam.x+=(tg.x-cam.x)*Math.min(1,(dt||.016)*5);cam.y+=(tg.y-cam.y)*Math.min(1,(dt||.016)*5);
    cam.x=vw>=W+2?W/2:Math.max(vw/2-1,Math.min(W+1-vw/2,cam.x));cam.y=vh>=H+2?H/2:Math.max(vh/2-1,Math.min(H+1-vh/2,cam.y));
    const X=x=>(x-cam.x)*s+cw/2,Y=y=>(y-cam.y)*s+ch/2;
    ctx.fillStyle="#7cc4e8";ctx.fillRect(0,0,cw,ch);ctx.fillStyle="#5aa8d0";for(let i=0;i<30;i++){ctx.beginPath();ctx.arc(X((i*7.3)%44-7),Y((i*13.7)%60-9),s*.4,0,7);ctx.fill()}
    ctx.fillStyle="#c9a26b";ctx.fillRect(X(-.6),Y(-.6),(W+1.2)*s,(H+1.2)*s);ctx.drawImage(floor,X(0),Y(0),W*s,H*s);
    WALLS.forEach(w=>{ctx.fillStyle="#b5835a";ctx.beginPath();ctx.roundRect(X(w.x),Y(w.y),w.w*s,w.h*s,s*.25);ctx.fill();ctx.fillStyle="#d9a877";ctx.beginPath();ctx.roundRect(X(w.x),Y(w.y)-s*.35,w.w*s,w.h*s,s*.25);ctx.fill();
      ctx.strokeStyle="rgba(0,0,0,.18)";ctx.lineWidth=s*.08;for(let x=w.x+1;x<w.x+w.w;x+=1){ctx.beginPath();ctx.moveTo(X(x),Y(w.y)-s*.35);ctx.lineTo(X(x),Y(w.y+w.h)-s*.35);ctx.stroke()}});
    ST.forEach(st=>{ctx.font=`${s*1.2}px sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("⭐",X(st.x),Y(st.y)+Math.sin(performance.now()/200+st.x)*s*.15)});
    U.slice().sort((a,b)=>a.y-b.y).forEach(u=>{const x=X(u.x),y=Y(u.y);
      if(!alive(u)){ctx.globalAlpha=.5;drawHero(ctx,u.h.id,X([10,15,20][u.i]),Y(u.team?3:H-3),s*.85,{wet:"#cfd8e3",soak:1});ctx.globalAlpha=1;
        ctx.fillStyle="#fff";ctx.font=`900 ${s*.7}px Nunito,sans-serif`;ctx.textAlign="center";ctx.fillText(Math.ceil(u.dead),X([10,15,20][u.i]),Y(u.team?3:H-3)-s*1.6);return}
      drawHero(ctx,u.h.id,x,y,s*.85,{ring:TEAMC[u.team],t:u.t,mv:u.mv,fx:u.fx,shield:u.shield>0});
      if(u.slow>0){ctx.font=`${s*.6}px sans-serif`;ctx.fillText("❄️",x+s*.9,y-s*.9)}
      const bw=s*2.2;ctx.fillStyle="rgba(0,0,0,.45)";ctx.fillRect(x-bw/2,y-s*2,bw,s*.32);ctx.fillStyle=u.team?"#ff6b6b":u.pl?"#5ee08a":"#4d96ff";ctx.fillRect(x-bw/2,y-s*2,bw*Math.max(0,u.hp/u.max),s*.32);
      ctx.fillStyle="#fff";ctx.font=`800 ${s*.5}px Nunito,sans-serif`;ctx.textAlign="center";ctx.textBaseline="alphabetic";ctx.fillText((u.stars?"⭐"+u.stars+" ":"")+u.name,x,y-s*2.2);
      if(u.pl){for(let k=0;k<3;k++){ctx.fillStyle=u.ammo>=k+1?"#ffb000":"rgba(0,0,0,.35)";ctx.fillRect(x-bw/2+k*bw/3+1,y-s*1.6,bw/3-2,s*.2)}}});
    B.forEach(b=>{ctx.fillStyle=b.c;ctx.strokeStyle="#fff";ctx.lineWidth=s*.08;ctx.beginPath();ctx.arc(X(b.x),Y(b.y),b.r*s,0,7);ctx.fill();ctx.stroke()});
    FX.forEach(f=>{if(f.rain){ctx.strokeStyle="rgba(155,93,229,.7)";ctx.lineWidth=s*.2;ctx.beginPath();ctx.arc(X(f.x),Y(f.y),3*s*(1.2-f.t*.3),0,7);ctx.stroke();return}
      ctx.fillStyle="#fff";ctx.strokeStyle="#222";ctx.lineWidth=s*.12;ctx.font=`900 ${s*.8}px Nunito,sans-serif`;ctx.textAlign="center";const yy=Y(f.y)-s*(3+(1.2-f.t));ctx.strokeText(f.txt,X(f.x),yy);ctx.fillText(f.txt,X(f.x),yy)});
    [0,1].forEach(t=>{if(hold[t]>0){ctx.fillStyle=TEAMC[t];ctx.beginPath();ctx.roundRect(cw/2-s*6,s*.5,s*12,s*1.6,s*.5);ctx.fill();ctx.fillStyle="#fff";ctx.font=`900 ${s*.9}px Nunito,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(`${t?A.team[1]:A.hold} ${Math.ceil(hold[t])}`,cw/2,s*1.3)}})}
  loop(step);
}

/* ---- the lobby: heroes, trophies, chests, daily missions ---- */
const LCSS=`#arl{position:fixed;inset:0;z-index:49;background:linear-gradient(#3b2a8a,#1d5fd1);color:#fff;overflow:auto;font-family:Nunito,Andika,system-ui,sans-serif;padding:max(10px,env(safe-area-inset-top)) 12px 30px}
#arl .top{display:flex;align-items:center;gap:8px;font-weight:900;font-size:20px;margin-bottom:8px}#arl .top b{flex:1}#arl .pill{background:rgba(0,0,0,.3);border-radius:14px;padding:6px 10px}
#arl button{font:900 18px Nunito,sans-serif;border:0;border-radius:16px;min-height:44px;padding:8px 14px;color:#fff;background:rgba(255,255,255,.2);box-shadow:0 4px 0 rgba(0,0,0,.25);cursor:pointer}
#arl .hero{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.12);border-radius:22px;padding:10px;flex-wrap:wrap}#arl .hero img{width:150px;height:150px}
#arl .hero .inf{flex:1;min-width:200px}#arl .hero h2{margin:0;font-size:30px}#arl .rar{display:inline-block;border-radius:10px;padding:2px 8px;font-size:14px;font-weight:900}
#arl .bar2{height:14px;background:rgba(0,0,0,.35);border-radius:8px;overflow:hidden;margin:6px 0}#arl .bar2 i{display:block;height:100%;background:#ffc83d}
#arl .go{background:#ffb000;font-size:26px;padding:12px 30px;box-shadow:0 6px 0 #b36b00}#arl .bx{background:#1fae5b;box-shadow:0 5px 0 #127a55}
#arl h3{margin:18px 0 8px}#arl .aroad{display:flex;align-items:flex-start;gap:8px;overflow-x:auto;padding-bottom:6px}#arl .rs{flex:0 0 92px;text-align:center;background:rgba(0,0,0,.25);border-radius:16px;padding:8px 4px;font-size:13px}
#arl .rs.ok{background:rgba(31,174,91,.55)}#arl .rs.can{background:#ffb000;animation:arlp 1s infinite}#arl .rs span{display:block;font-size:26px}#arl .rs img{width:44px;height:44px}
#arl .ms{display:flex;align-items:center;gap:10px;background:rgba(0,0,0,.25);border-radius:14px;padding:8px 10px;margin:6px 0}#arl .ms div{flex:1}
#arl .hg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}#arl .hc{background:rgba(255,255,255,.14);border-radius:18px;padding:8px;text-align:center;border:3px solid transparent}
#arl .hc.on{border-color:#ffe14d}#arl .hc img{width:90px;height:90px}#arl .hc.lk img{filter:grayscale(1) brightness(.5)}#arl .hc b{display:block}#arl .hc small{display:block;opacity:.85}
#arl .pop{position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;z-index:2;padding:20px}
#arl .chest{font-size:130px;cursor:pointer;animation:arls .5s infinite;background:none;box-shadow:none}#arl .rw{font-size:22px;font-weight:900;background:rgba(255,255,255,.15);border-radius:16px;padding:8px 16px}
#arl .tip{opacity:.9;font-size:15px}@keyframes arls{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}@keyframes arlp{50%{transform:scale(1.06)}}`;
function arena(S,api,done){
  brFix(S);const A=AX[L];let el=null;const th={};const img=(id,sz,o)=>th[id+sz+(o?1:0)]||(th[id+sz+(o?1:0)]=heroThumb(id,sz,o));
  if(!document.getElementById("arlcss")){const st=document.createElement("style");st.id="arlcss";st.textContent=LCSS;document.head.appendChild(st)}
  function chestRoll(){const r={eur:1+Math.floor(Math.random()*3),pp:[]};const own=Object.keys(S.h);
    const id=own[Math.floor(Math.random()*own.length)],n=8+Math.floor(Math.random()*13);r.pp.push([id,n]);
    const lock=HEROES.filter(h=>!S.h[h.id]),w=[.16,.1,.06,.03];
    if(lock.length&&Math.random()<lock.reduce((a,h)=>a+w[h.r],0)/Math.max(1,lock.length)*1.5){const h=lock.sort((a,b)=>a.r-b.r)[0];r.hero=h.id}return r}
  function give(r){if(r.eur)api.give(r.eur,"🎁 +"+r.eur+" €");r.pp.forEach(([id,n])=>{if(S.h[id])S.h[id].pp+=n});if(r.hero&&!S.h[r.hero])S.h[r.hero]={lv:1,tr:0,pp:0};api.save()}
  function popRewards(list){const p=document.createElement("div");p.className="pop";
    p.innerHTML=`<p style="font-size:22px;font-weight:900">${A.tap}</p><button class="chest">🎁</button>`;el.appendChild(p);
    p.querySelector(".chest").onclick=()=>{chime([523,659,784,1046,1318]);
      p.innerHTML=`<b style="font-size:32px">${A.got}</b>`+list.map(r=>(r.eur?`<div class="rw">💶 +${r.eur} €</div>`:"")+r.pp.map(([id,n])=>`<div class="rw"><img src="${img(id,40)}" width="56" height="56" style="vertical-align:middle"> ${A.H[id][0]} +${n} ${A.pp}</div>`).join("")+(r.hero?`<div class="rw" style="background:#ffb000">${A.newH} <img src="${img(r.hero,40)}" width="70" height="70" style="vertical-align:middle"> ${A.H[r.hero][0]}</div>`:"")).join("")+`<button class="bx">OK</button>`;
      p.querySelector("button").onclick=()=>{p.remove();draw()}}}
  function draw(){brFix(S);const tr=trophies(S),h=HBY(S.sel),me=S.h[S.sel],eur=api.eur(),nx=me.lv<MAXLV?PPN[me.lv]:0;
    const roadH=ROAD.map((m,i)=>{const got=S.road.includes(i),can=!got&&tr>=m[0];const ic=m[1]=="hero"?`<img src="${img(m[2],30)}">`:`<span>${m[1]=="box"?"🎁":"💶"}</span>`;
      return `<div class="rs ${got?"ok":can?"can":""}" ${can?`data-rd="${i}"`:""}>🏆 ${m[0]}${ic}${m[1]=="hero"?A.H[m[2]][0]:m[1]=="box"?"×"+m[2]:"+"+m[2]+" €"}${got?"<br>✓":can?`<br><b>${A.claim}</b>`:""}</div>`}).join("");
    const D=S.day,mv=[D.w,D.c,D.b],mg=[2,20,1];
    el.innerHTML=`<div class="top"><button id="alx">✕</button><b>🎨 ${A.title}</b><span class="pill">🏆 ${tr}</span><span class="pill">💶 ${eur} €</span></div>
    <div class="hero"><img src="${img(S.sel,75)}" alt=""><div class="inf"><h2>${A.H[S.sel][0]}</h2><span class="rar" style="background:${RAR[h.r]}">${A.rar[h.r]}</span> <span class="pill">${A.lv} ${me.lv}</span> <span class="pill">🏆 ${me.tr}</span>
      <p style="margin:6px 0">${A.H[S.sel][1]}<br>⚡ ${A.H[S.sel][2]}</p>
      ${me.lv<MAXLV?`<small>${A.pp}: ${me.pp}/${nx}</small><div class="bar2"><i style="width:${Math.min(100,me.pp/nx*100)}%"></i></div><button id="alv" ${me.pp>=nx?"":"style=opacity:.5"}>⬆️ ${A.lvUp} · ${EUN[me.lv]} €</button>`:`<b>⭐ ${A.max}</b>`}</div></div>
    <p style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:14px 0"><button class="go" id="aplay">▶ ${A.play} · 5 €</button><button class="bx" id="abox">🎁 ${A.open} (${S.box})</button></p>
    <p class="tip" id="amsg2">${A.tip}</p>
    <h3>🏆 ${A.road}</h3><div class="aroad">${roadH}</div>
    <h3>📅 ${A.miss}</h3>${A.m.map((m,i)=>{const ok=mv[i]>=mg[i],got=D.got.includes(i);return `<div class="ms"><div>${m}<div class="bar2"><i style="width:${Math.min(100,mv[i]/mg[i]*100)}%"></i></div></div>${got?"✅":ok?`<button class="bx" data-ms="${i}">🎁 ${A.claim}</button>`:`<span>${Math.min(mv[i],mg[i])}/${mg[i]}</span>`}</div>`}).join("")}
    <h3>🦸 ${A.heroes}</h3><div class="hg">${HEROES.map(x=>{const o=S.h[x.id],rd=ROAD.find(m=>m[2]==x.id);return `<button class="hc ${x.id==S.sel?"on":""} ${o?"":"lk"}" data-hero="${x.id}"><img src="${img(x.id,45)}" alt=""><b>${A.H[x.id][0]}</b><small style="color:${RAR[x.r]}">${A.rar[x.r]}</small><small>${o?`${A.lv} ${o.lv} · 🏆 ${o.tr}`:`🔒 ${A.unlock} 🏆 ${rd?rd[0]:"?"}`}</small></button>`}).join("")}</div>`;
    el.querySelector("#alx").onclick=()=>{el.remove();el=null;api.save();done&&done()};
    el.querySelector("#aplay").onclick=()=>{if(!api.pay(5)){el.querySelector("#amsg2").textContent=A.need;return}
      el.style.display="none";onEnd=res=>{el.style.display="";if(res&&res.kind=="arena"){const hh=S.h[res.hero];
        if(res.result=="win"){hh.tr+=10;S.day.w++;api.give(2,"🏆 +10 · +2 €")}else if(res.result=="draw")hh.tr+=3;else hh.tr=Math.max(0,hh.tr-(trophies(S)>40?3:0));
        hh.pp+=res.result=="win"?6:3;api.save()}draw()};keys={};arenaMatch(S,S.sel)};
    el.querySelector("#abox").onclick=()=>{if(S.box<1){el.querySelector("#amsg2").textContent=A.noBox;return}S.box--;const r=chestRoll();give(r);popRewards([r])};
    const lv=el.querySelector("#alv");if(lv)lv.onclick=()=>{if(me.pp<nx){el.querySelector("#amsg2").textContent=A.needPP;return}if(!api.pay(EUN[me.lv])){el.querySelector("#amsg2").textContent=A.need;return}
      me.pp-=nx;me.lv++;chime([523,659,784,1046]);api.save();draw()};
    el.querySelectorAll("[data-hero]").forEach(b=>b.onclick=()=>{if(S.h[b.dataset.hero]){S.sel=b.dataset.hero;api.save();draw()}});
    el.querySelectorAll("[data-rd]").forEach(b=>b.onclick=()=>{const i=+b.dataset.rd,m=ROAD[i];S.road.push(i);
      if(m[1]=="hero"){if(!S.h[m[2]])S.h[m[2]]={lv:1,tr:0,pp:0};api.save();popRewards([{pp:[],hero:m[2]}])}
      else if(m[1]=="eur"){api.give(m[2],"🏆 +"+m[2]+" €");api.save();draw()}else{S.box+=m[2];api.save();draw()}});
    el.querySelectorAll("[data-ms]").forEach(b=>b.onclick=()=>{S.day.got.push(+b.dataset.ms);S.box++;api.save();chime([523,784]);draw()})}
  el=document.createElement("div");el.id="arl";document.body.appendChild(el);draw()}

/* ---- O meu clube: player cards bought with euros, build a 7-a-side team (cards = names only, cartoon, no photos or badges) ---- */
const CX={pt:{title:"O meu clube",team:"A minha equipa (7 jogadores)",buy:"Contratar",own:"Contratado",inT:"Na equipa",add:"Pôr na equipa",rm:"Tirar",play:"Jogar com a minha equipa",need:"Precisas de mais euros! Acaba lições para ganhar.",full:"A equipa já tem 7. Tira um jogador primeiro.",gk1:"Só pode haver 1 guarda-redes.",empty:"Contrata jogadores e põe-nos na equipa! Os lugares vazios são jogados por miúdos do bairro.",pow:"Força da equipa",hint:"Os cromos são desenhos com o nome do jogador. Cada jogador tem força: quanto mais forte, mais rápido corre e melhor remata.",pos:{GR:"Guarda-redes",DEF:"Defesa",MED:"Médio",AV:"Avançado"},grp:{lenda:"⭐ Lendas",craque:"🌍 Craques do mundo",portugal:"🔵 Seleção das Ilhas",clube:"🟢 Jogadores do Clube Trovão"},kid:"Miúdo"},
 en:{title:"My club",team:"My team (7 players)",buy:"Sign",own:"Signed",inT:"In the team",add:"Add to team",rm:"Remove",play:"Play with my team",need:"You need more euros! Finish lessons to earn some.",full:"The team already has 7. Remove a player first.",gk1:"Only 1 goalkeeper allowed.",empty:"Sign players and put them in your team! Empty places are played by kids from the street.",pow:"Team strength",hint:"Cards are drawings with the player's name. Each player has a strength: the stronger, the faster he runs and the better he shoots.",pos:{GR:"Goalkeeper",DEF:"Defender",MED:"Midfielder",AV:"Forward"},grp:{lenda:"⭐ Legends",craque:"🌍 World stars",portugal:"🔵 Islands national team",clube:"🟢 Thunder FC players"},kid:"Kid"}};
const CCSS=`#arl .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:10px}
#arl .card{border-radius:16px;padding:8px 6px;text-align:center;color:#222;box-shadow:0 4px 0 rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;gap:3px;min-height:0}
#arl .card.g0{background:linear-gradient(#fff3b0,#f5c518)}#arl .card.g1{background:linear-gradient(#e3f1ff,#7fb6ff)}#arl .card.g2{background:linear-gradient(#ffe3e3,#ff8a8a)}#arl .card.g3{background:linear-gradient(#e9fbe9,#7fd99a)}
#arl .card .ov{font-size:24px;font-weight:900;line-height:1}#arl .card b{font-size:14px;line-height:1.1}#arl .card small{font-size:12px;opacity:.8}
#arl .card button{white-space:nowrap;font-size:14px;min-height:36px;padding:4px 10px;background:#1d5fd1;color:#fff}#arl .card.in{outline:4px solid #ffe14d}#arl .card .own{background:#1fae5b}
#arl .pitch{background:repeating-linear-gradient(#3ea64b 0 40px,#37993f 40px 80px);border-radius:18px;padding:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;border:3px solid #fff}
#arl .slot{background:rgba(0,0,0,.25);border-radius:12px;padding:6px 4px;text-align:center;font-size:13px;font-weight:800;min-height:70px}#arl .slot svg{width:36px;height:36px}`;
const avatar=(num,c)=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="8" fill="${c}"/><path d="M6 40c0-10 6-15 14-15s14 5 14 15z" fill="${c}"/><text x="20" y="37" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${num}</text></svg>`;
function club(S,api,DATA,done){
  const C=CX[L],G=["lenda","craque","portugal","clube"];S.own=S.own||[];S.team=(S.team||[]).filter(id=>S.own.includes(id));let el=null,note="";
  if(!document.getElementById("arlcss")){const st=document.createElement("style");st.id="arlcss";st.textContent=LCSS;document.head.appendChild(st)}
  if(!document.getElementById("clcss")){const st=document.createElement("style");st.id="clcss";st.textContent=CCSS;document.head.appendChild(st)}
  const by=id=>DATA.find(d=>d.id==id);
  const lineup=()=>{const t=S.team.map(by).filter(Boolean),gk=t.find(p=>p.pos=="GR"),rest=t.filter(p=>p!==gk).sort((a,b)=>["DEF","MED","AV"].indexOf(a.pos)-["DEF","MED","AV"].indexOf(b.pos));
    const out=[gk||null];for(let i=0;i<6;i++)out.push(rest[i]||null);return out};
  const power=()=>{const l=lineup();return Math.round(l.reduce((a,p)=>a+(p?p.ov:60),0)/7)};
  function draw(){const l=lineup(),eur=api.eur();
    el.innerHTML=`<div class="top"><button id="alx">✕</button><b>⚽ ${C.title}</b><span class="pill">💪 ${C.pow} ${power()}</span><span class="pill">💶 ${eur} €</span></div>
    <h3>${C.team}</h3><div class="pitch">${l.map((p,i)=>`<div class="slot">${avatar(p?p.num:"?",p?"#ffe14d":"rgba(255,255,255,.5)")}<br>${p?p.n.split(" ").slice(-1)[0]:C.kid}<br><small>${C.pos[i==0?"GR":p?p.pos:"MED"]}</small></div>`).join("")}</div>
    <p style="text-align:center;margin:14px 0"><button class="go" id="cplay">▶ ${C.play} · 10 €</button></p>
    <p class="tip" id="cnote">${note||(S.team.length?C.hint:C.empty)}</p>
    ${G.map((g,gi)=>{const L2=DATA.filter(d=>d.g==g);return L2.length?`<h3>${C.grp[g]}</h3><div class="cards">${L2.map(d=>{const o=S.own.includes(d.id),inn=S.team.includes(d.id);
      return `<div class="card g${gi} ${inn?"in":""}"><span class="ov">${d.ov}</span>${avatar(d.num,"#24303f")}<b>${d.n}</b><small>${C.pos[d.pos]}</small>${!o?`<button data-cb="${d.id}">${C.buy} · ${d.p} €</button>`:inn?`<button class="own" data-cr="${d.id}">✓ ${C.rm}</button>`:`<button class="own" data-ca="${d.id}">${C.add}</button>`}</div>`}).join("")}</div>`:""}).join("")}`;
    el.querySelector("#alx").onclick=()=>{el.remove();el=null;api.save();done&&done()};
    el.querySelector("#cplay").onclick=()=>{if(!api.pay(10)){note=C.need;draw();return}const l=lineup();
      const team=l.map((p,i)=>p?{n:p.n,num:p.num,ov:p.ov}:{n:C.kid+" "+(i+1),num:[1,4,3,6,8,10,9][i],ov:70});
      el.style.display="none";onEnd=res=>{el.style.display="";api.result&&api.result(res);draw()};keys={};football({team})};
    el.querySelectorAll("[data-cb]").forEach(b=>b.onclick=()=>{const d=by(b.dataset.cb);if(!api.pay(d.p)){note=C.need;draw();return}S.own.push(d.id);
      if(S.team.length<7&&!(d.pos=="GR"&&S.team.some(id=>by(id).pos=="GR")))S.team.push(d.id);note="";chime([523,659,784,1046]);api.save();draw()});
    el.querySelectorAll("[data-ca]").forEach(b=>b.onclick=()=>{const d=by(b.dataset.ca);if(S.team.length>=7){note=C.full;draw();return}
      if(d.pos=="GR"&&S.team.some(id=>by(id).pos=="GR")){note=C.gk1;draw();return}
      const outf=S.team.filter(id=>by(id).pos!="GR").length;if(d.pos!="GR"&&outf>=6){note=C.full;draw();return}
      S.team.push(d.id);note="";api.save();draw()});
    el.querySelectorAll("[data-cr]").forEach(b=>b.onclick=()=>{S.team=S.team.filter(id=>id!=b.dataset.cr);note="";api.save();draw()})}
  el=document.createElement("div");el.id="arl";document.body.appendChild(el);draw()}

if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
window.Arcade={play(kind,lang,cb){if(root)return;L=TX[lang]?lang:"pt";onEnd=cb;keys={};({football,platform:platformer,dash,jitsu,boxe}[kind]||platformer)()},
 arena(lang,S,api,cb){if(root||document.getElementById("arl"))return;L=AX[lang]?lang:"pt";arena(S,api,cb)},
 club(lang,S,api,data,cb){if(root||document.getElementById("arl"))return;L=CX[lang]?lang:"pt";club(S,api,data,cb)}};
})();
