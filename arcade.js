// Ler a brincar: arcade games bought with the app's euros (football match, monster platformer)
(function(){
const TX={
 pt:{goal:"GOLO!",time:"Fim do jogo!",win:"Ganhaste!",draw:"Empate!",lose:"Perdeste, mas jogaste bem!",kick:"Chutar",jump:"Saltar",
   us:"Leões",them:"Tubarões",coins:"Moedas",level:"Nível",flag:"Chegaste à bandeira!",back:"Voltar",start:"Toca para começar",
   helpF:"Arrasta o círculo para correr. Toca em Chutar para rematar à baliza de cima!",helpP:"Usa ◀ ▶ para andar e Saltar para pular. Salta em cima das bolhas e apanha as moedas!"},
 en:{goal:"GOAL!",time:"Full time!",win:"You won!",draw:"It's a draw!",lose:"You lost, but you played well!",kick:"Kick",jump:"Jump",
   us:"Lions",them:"Sharks",coins:"Coins",level:"Level",flag:"You reached the flag!",back:"Back",start:"Tap to start",
   helpF:"Drag the circle to run. Tap Kick to shoot at the top goal!",helpP:"Use ◀ ▶ to move and Jump to jump. Stomp on the blobs and grab the coins!"}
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
function football(){
  const t=TX[L],W=68,H=105,GW=18;
  open(`${t.us} 0 – 0 ${t.them}`,`<div class="joy" aria-label="joystick"><i></i></div><button class="b big" data-k="kick">${t.kick}</button>`);
  const mk=(team,x,y,gk)=>({team,x,y,hx:x,hy:y,gk,fx:0,fy:team?1:-1,cd:0});
  let P=[],ball,score=[0,0],time=180,pause=1.2,started=false,ctrl=null,flash=0,over=false;
  function kickoff(toTeam){P=[mk(0,34,99,1),mk(0,34,80),mk(0,16,64),mk(0,52,64),mk(1,34,6,1),mk(1,34,25),mk(1,16,41),mk(1,52,41)];
    ball={x:34,y:52.5,vx:0,vy:0,owner:null};const c=P.find(p=>p.team==toTeam&&!p.gk&&p.hx==16);c.x=34;c.y=toTeam?49:56;pause=1}
  kickoff(0);
  msg("⚽",t.helpF,t.start).querySelector("#amb").onclick=()=>{started=true;msg()};
  const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function moveTo(p,x,y,sp,dt){const dx=x-p.x,dy=y-p.y,m=Math.hypot(dx,dy);if(m<.3)return;const s=Math.min(m,sp*dt);p.x+=dx/m*s;p.y+=dy/m*s;p.fx=dx/m;p.fy=dy/m}
  function kick(p,tx,ty,pow){const dx=tx-ball.x,dy=ty-ball.y,m=Math.hypot(dx,dy)||1;ball.vx=dx/m*pow;ball.vy=dy/m*pow;ball.owner=null;p.cd=.35;chime([660])}
  function step(dt){
    if(!started||over){draw();return}
    if(flash>0){flash-=dt;if(flash<=0){msg()}draw();return}
    time-=dt;$("#atm").textContent=fmt(time);
    if(time<=0){over=true;const r=score[0]>score[1]?"win":score[0]==score[1]?"draw":"lose";chime(r=="win"?[523,659,784,1046]:[392,330]);
      msg(t.time,`${t.us} ${score[0]} – ${score[1]} ${t.them}<br>${t[r]}`,t.back).querySelector("#amb").onclick=()=>close({kind:"football",result:r,score});draw();return}
    if(pause>0){pause-=dt;draw();return}
    P.forEach(p=>p.cd=Math.max(0,p.cd-dt));
    // who the child controls: our outfield player nearest the ball (with a little stickiness)
    const ours=P.filter(p=>p.team==0&&!p.gk);let near=ours.reduce((a,b)=>d(a,ball)<d(b,ball)?a:b);
    if(!ctrl||ball.owner&&ball.owner.team==0&&!ball.owner.gk)ctrl=ball.owner&&ball.owner.team==0&&!ball.owner.gk?ball.owner:ctrl||near;
    if(ctrl!==near&&d(near,ball)+4<d(ctrl,ball)&&ball.owner!==ctrl)ctrl=near;
    let ix=joy.x+((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0),iy=joy.y+((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0);
    const im=Math.hypot(ix,iy);if(im>1){ix/=im;iy/=im}
    if(im>.15){ctrl.x+=ix*21*dt;ctrl.y+=iy*21*dt;ctrl.fx=ix/(im||1);ctrl.fy=iy/(im||1)}
    if(keys.kick||keys[" "]){keys.kick=keys[" "]=false;
      if(ball.owner===ctrl||(!ball.owner&&d(ctrl,ball)<3.2)){const aimX=W/2+(ctrl.x-W/2)*.25;kick(ctrl,ball.owner===ctrl&&ctrl.y>40?ctrl.x+ctrl.fx*20:aimX,ball.owner===ctrl&&ctrl.y>40?ctrl.y+ctrl.fy*20-8:-2,ctrl.y<40?62:50)}}
    const by=ball.y;
    P.forEach(p=>{if(p===ctrl)return;
      if(p.gk){const gy=p.team?5:100,tx=Math.max(W/2-GW/2+1,Math.min(W/2+GW/2-1,ball.x));
        const close=Math.abs(ball.y-gy)<14;moveTo(p,close&&!ball.owner?ball.x:tx,close&&!ball.owner?ball.y:gy,p.team?12:14,dt);
        if(ball.owner===p&&p.cd<=0)kick(p,W/2+(Math.random()-.5)*30,p.team?70:35,45);return}
      if(p.team==1){const chaser=P.filter(q=>q.team==1&&!q.gk).reduce((a,b)=>d(a,ball)<d(b,ball)?a:b);
        if(ball.owner===p){moveTo(p,W/2+(p.x-W/2)*.5,H+2,13.5,dt);if(p.y>H-28&&p.cd<=0)kick(p,W/2+(Math.random()-.5)*GW*1.4,H+2,40)}
        else if(p===chaser&&ball.owner?.team!==1)moveTo(p,ball.x,ball.y,13.5,dt);
        else moveTo(p,p.hx,p.hy+(by-H/2)*.45,11,dt)}
      else{if(ball.owner===p){moveTo(p,p.x,p.y-1,13,dt);if(p.cd<=0&&Math.random()<dt*.8)kick(p,W/2,-2,45)}
        else moveTo(p,p.hx+(ball.x-W/2)*.2,p.hy+(by-H/2)*.5,11,dt)}});
    P.forEach(p=>{p.x=Math.max(1,Math.min(W-1,p.x));p.y=Math.max(1,Math.min(H-1,p.y))});
    // possession and tackles
    if(ball.owner){const o=ball.owner;
      P.forEach(q=>{if(q.team!==o.team&&d(q,o)<2.4&&q.cd<=0&&Math.random()<dt*(q===ctrl?6:(o===ctrl?1.1:2))){ball.owner=q;o.cd=.6}})}
    else{P.forEach(p=>{if(!ball.owner&&p.cd<=0&&d(p,ball)<2.2&&Math.hypot(ball.vx,ball.vy)<(p.gk?70:38))ball.owner=p})}
    if(ball.owner){const o=ball.owner;ball.x=o.x+o.fx*1.7;ball.y=o.y+o.fy*1.7;ball.vx=ball.vy=0}
    else{ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;const fr=Math.max(0,1-1.1*dt);ball.vx*=fr;ball.vy*=fr}
    if(ball.x<.5||ball.x>W-.5){ball.vx*=-.7;ball.x=Math.max(.5,Math.min(W-.5,ball.x));if(ball.owner)ball.owner=null}
    const inGoal=Math.abs(ball.x-W/2)<GW/2;
    if(ball.y<0||ball.y>H){if(inGoal){const s=ball.y<0?0:1;score[s]++;$("#asc").textContent=`${t.us} ${score[0]} – ${score[1]} ${t.them}`;
        chime(s==0?[523,659,784,1046,1318]:[440,330]);msg(t.goal,`${t.us} ${score[0]} – ${score[1]} ${t.them}`);flash=1.8;kickoff(s==0?1:0);ctrl=null}
      else{ball.vy*=-.6;ball.y=Math.max(0,Math.min(H,ball.y));ball.owner=null}}
    draw()}
  function draw(){const cw=cv.width,ch=cv.height,m=10*dpr,s=Math.min((cw-2*m)/W,(ch-2*m-150*dpr)/H),ox=(cw-W*s)/2,oy=Math.max(m+6*dpr,(ch-150*dpr-H*s)/2);
    ctx.fillStyle="#2f8f3a";ctx.fillRect(0,0,cw,ch);
    for(let i=0;i<10;i++){ctx.fillStyle=i%2?"#3aa047":"#34983f";ctx.fillRect(ox,oy+i*H*s/10,W*s,H*s/10)}
    ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=2*dpr;ctx.strokeRect(ox,oy,W*s,H*s);
    ctx.beginPath();ctx.moveTo(ox,oy+H*s/2);ctx.lineTo(ox+W*s,oy+H*s/2);ctx.stroke();
    ctx.beginPath();ctx.arc(ox+W*s/2,oy+H*s/2,9*s,0,7);ctx.stroke();
    [[0,1],[H,-1]].forEach(([y,dir])=>{ctx.strokeRect(ox+(W/2-20)*s,oy+y*s+(dir<0?-16*s:0),40*s,16*s);ctx.strokeRect(ox+(W/2-9)*s,oy+y*s+(dir<0?-6*s:0),18*s,6*s);
      ctx.fillStyle="rgba(255,255,255,.9)";ctx.fillRect(ox+(W/2-GW/2)*s,oy+y*s+(dir<0?0:-3*s),GW*s,3*s);
      ctx.strokeStyle="rgba(255,255,255,.4)";for(let k=1;k<9;k++){const x=ox+(W/2-GW/2+k*GW/9)*s;ctx.beginPath();ctx.moveTo(x,oy+y*s);ctx.lineTo(x,oy+y*s-dir*3*s);ctx.stroke()}ctx.strokeStyle="rgba(255,255,255,.85)"});
    const r=2.1*s;
    P.forEach(p=>{const x=ox+p.x*s,y=oy+p.y*s;ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(x+r*.3,y+r*.5,r,r*.6,0,0,7);ctx.fill();
      if(p===ctrl){ctx.strokeStyle="#ffe14d";ctx.lineWidth=3*dpr;ctx.beginPath();ctx.arc(x,y,r*1.6,0,7);ctx.stroke();ctx.fillStyle="#ffe14d";ctx.beginPath();ctx.moveTo(x,y-r*2.2);ctx.lineTo(x-r*.6,y-r*3.1);ctx.lineTo(x+r*.6,y-r*3.1);ctx.fill()}
      ctx.fillStyle=p.gk?(p.team?"#7dd3fc":"#ffd166"):(p.team?"#2a7de1":"#ff6b3d");ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      ctx.lineWidth=2*dpr;ctx.strokeStyle="#fff";ctx.stroke();
      ctx.fillStyle="#2b1a12";ctx.beginPath();ctx.arc(x+p.fx*r*.35,y+p.fy*r*.35,r*.55,0,7);ctx.fill()});
    const bx=ox+ball.x*s,byy=oy+ball.y*s,br=1.05*s;ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(bx+br*.3,byy+br*.5,br,br*.6,0,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(bx,byy,br,0,7);ctx.fill();ctx.strokeStyle="#222";ctx.lineWidth=1*dpr;ctx.stroke();ctx.fillStyle="#222";ctx.beginPath();ctx.arc(bx,byy,br*.35,0,7);ctx.fill()}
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
window.Arcade={play(kind,lang,cb){if(root)return;L=TX[lang]?lang:"pt";onEnd=cb;keys={};(kind=="football"?football:platformer)()}};
})();
