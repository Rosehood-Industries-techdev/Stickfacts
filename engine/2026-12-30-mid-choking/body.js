// Choking adult first aid — SHADED STYLE (2026-12-27 remake). Standard guidance: up to 5 back blows, up to 5 abdominal thrusts, repeat, call emergency services if not cleared.
function arrow(x,y,s,r,col,k){ return pop5(x,y,k,tr(x,y,s,r,`<path d="M-90 0 L40 0 L40 -40 L110 20 L40 80 L40 40 L-90 40Z" transform="translate(0 -20)" fill="${col}" stroke="${OL}" stroke-width="8"/>`)); }
function count(x,y,t,t0){ const n=Math.min(5,Math.max(0,Math.floor((t-t0)/.55)+1)); let g=""; for(let i=0;i<5;i++) g+=`<circle cx="${x-160+i*80}" cy="${y}" r="30" fill="${i<n?"#fa5252":"#fff"}" stroke="${OL}" stroke-width="6"/><text x="${x-160+i*80}" y="${y+13}" text-anchor="middle" font-family="Marker" font-size="36" fill="${i<n?"#fff":OL}">${i+1}</text>`; return t>t0?`<g filter="url(#ds)">${g}</g>`:""; }
function phone(x,y,s,t){ return tr(x,y,s,Math.sin(t*20)*4,`<rect x="-80" y="-150" width="160" height="300" rx="26" fill="#343a40" stroke="${OL}" stroke-width="8"/><rect x="-66" y="-128" width="132" height="250" rx="12" fill="#fa5252"/><text y="20" text-anchor="middle" font-family="Marker" font-size="56" fill="#fff">SOS</text>`); }
window.render=function(t){
  const beats=[
  sbeat(0,(t)=>({w:room(t)+scep(540,t,"hold",{face:"shock",s:1.35,y:1760,squash:Math.abs(Math.sin(t*10))*.06}),top:sov0(t,1500,"CAN'T SPEAK OR COUGH?",92,"#ff8787")}),{z:1.02}),
  sbeat(1,(t)=>{ const b=WF(1,"blows"); const hit=Math.max(0,Math.sin((t-b)*11)); return {w:room(t)+scep(420,t,[[-80,-320,-120,-230],[80,-320,120,-230]],{face:"shock",s:1.1,lean:.3})+narr(720,t,[[-90,-400,-200-hit*40,-420],[80,-330,120,-250]],{s:1.1,talk:false,flip:true})+arrow(560,1170,.8,180,"#ffd43b",vis(t,b)),top:sov(t,1,"forward",560,"LEAN THEM FORWARD",96,"#fff")+sov(t,1,"five",1500,"UP TO 5 BACK BLOWS",100,"#ffd43b")+count(540,690,t,b)}; }),
  sbeat(2,(t)=>{ const th=WF(2,"thrusts"), up=WF(2,"inwards"); return {w:room(t)+narr(600,t,[[-90,-360,-170,-330],[80,-330,120,-250]],{s:1.1,talk:false,flip:true})+scep(470,t,"hold",{face:"shock",s:1.1})+arrow(470,1260,.8,-50,"#4dabf7",vis(t,up)),top:sov(t,2,"behind",560,"STAND BEHIND THEM",96,"#fff")+sov(t,2,"thrusts",1500,"UP TO 5 ABDOMINAL THRUSTS",80,"#ffd43b")+count(540,690,t,th)}; }),
  sbeat(3,(t)=>{ const a=WF(3,"ambulance"); return {w:room(t)+narr(320,t,"point")+(t>a?phone(760,1050,1.1,t):""),top:sov(t,3,"switching",560,"KEEP SWITCHING",104,"#fff")+sov(t,3,"ambulance",1500,"CALL AN AMBULANCE",104,"#ff8787")}; }),
  sbeat(4,(t)=>({w:meadow(t)+narr(300,t,"point")+scep(780,t,"think"),top:sov(t,4,"known",420,"WOULD YOU HAVE KNOWN?",86,"#ffd43b")+sov(t,4,"save",1500,"IT COULD SAVE A LIFE",96,"#fff")+sfollow(t,4)})),
  ];
  srun(t,beats,["SOMEONE'S CHOKING?","DO THIS","#ff8787"]);
};
