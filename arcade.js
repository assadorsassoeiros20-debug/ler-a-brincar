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
  // kits: shirt, shorts, socks, number colour, skin and hair vary per player
  const KIT=[{sh:"#ff6b1a",st:"#ffffff",so:"#ff6b1a",nm:"#fff"},{sh:"#1d5fd1",st:"#0d1b3a",so:"#1d5fd1",nm:"#fff"}],GKK=[{sh:"#ffd400",st:"#222",so:"#ffd400",nm:"#222"},{sh:"#22c55e",st:"#222",so:"#22c55e",nm:"#123"}];
  const SKIN=["#f2c7a5","#e0ac83","#c68a5e","#8d5a3b","#f5d0b5"],HAIR=["#2b1a12","#5a3a22","#111","#c58b3c","#3b2a20"];
  const F0=[[34,100,1],[22,85],[46,85],[13,68],[34,72],[55,68],[34,57]];
  const mk=(team,[x,y,gk],n)=>{const yy=team?H-y:y;return{team,x,y:yy,hx:x,hy:yy,gk:!!gk,fx:0,fy:team?1:-1,cd:0,ph:Math.random()*6,mv:0,num:gk?1:[0,4,3,6,8,10,9][n],skin:SKIN[(n+team*2)%5],hair:HAIR[(n*3+team)%5]}};
  let P=[],ball,score=[0,0],time=180,pause=1.2,started=false,ctrl=null,flash=0,over=false,cam={x:34,y:80};
  const crowd=Array.from({length:900},()=>({u:Math.random(),v:Math.random(),c:["#ff6b1a","#1d5fd1","#ffffff","#ffd400","#e8392b","#0d1b3a"][Math.floor(Math.random()*6)],k:Math.random()*6}));
  function kickoff(toTeam){P=[];[0,1].forEach(tm=>F0.forEach((f,n)=>P.push(mk(tm,f,n))));
    ball={x:34,y:52.5,z:0,vx:0,vy:0,vz:0,owner:null,rot:0};const c=P.find(p=>p.team==toTeam&&p.num==9);c.x=34;c.y=toTeam?50:55;pause=1}
  kickoff(0);
  msg("⚽",t.helpF,t.start).querySelector("#amb").onclick=()=>{started=true;msg()};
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
    if(im>.15){const sp=ball.owner===ctrl?18:20;ctrl.x+=ix*sp*dt;ctrl.y+=iy*sp*dt;ctrl.fx=ix/Math.max(im,.01);ctrl.fy=iy/Math.max(im,.01);ctrl.mv=sp*Math.min(1,im)}
    if(keys.kick||keys[" "]){keys.kick=keys[" "]=false;
      if(ball.owner===ctrl||(!ball.owner&&d(ctrl,ball)<3.2&&ball.z<1.5)){
        if(ctrl.y<42)kick(ctrl,W/2+(ctrl.x-W/2)*.2+(Math.random()-.5)*8,-2,60,7);
        else{const mates=ours.filter(m=>m!==ctrl&&m.y<ctrl.y-6);const tg=mates.length?mates.reduce((a,b)=>Math.abs(a.x-ctrl.x-ctrl.fx*15)<Math.abs(b.x-ctrl.x-ctrl.fx*15)?a:b):null;
          tg?kick(ctrl,tg.x,tg.y-3,42,4):kick(ctrl,ctrl.x+ctrl.fx*20,ctrl.y+ctrl.fy*20-6,45,5)}}}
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
        else moveTo(p,p.hx+(ball.x-W/2)*.25,p.hy+(by-H/2)*.55,10.5,dt)}});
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
window.Arcade={play(kind,lang,cb){if(root)return;L=TX[lang]?lang:"pt";onEnd=cb;keys={};(kind=="football"?football:platformer)()}};
})();
