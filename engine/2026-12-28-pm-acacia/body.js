// Trees warn each other (acacia) — SHADED STYLE (2026-12-27 remake)
const XD=`<radialGradient id="giraffeg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffe8a1"/><stop offset=".6" stop-color="#fcc419"/><stop offset="1" stop-color="#e67700"/></radialGradient><radialGradient id="gasg"><stop offset="0" stop-color="#d0bfff" stop-opacity=".85"/><stop offset="1" stop-color="#b197fc" stop-opacity="0"/></radialGradient>`;
function giraffe2(x,y,s,t,o){ o=o||{}; const chew=o.eat?Math.sin(t*10)*4:0, wk=o.walk?Math.sin(t*6):0; let g=`<ellipse cx="0" cy="10" rx="200" ry="24" fill="#000" opacity=".25" filter="url(#blur)"/>`;
  for(const [lx,ph] of [[-110,0],[-60,1],[70,0],[120,1]]){ const sw=(ph?wk:-wk)*18; g+=`<path d="M${lx} -200 L${lx+sw} 0" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M${lx} -200 L${lx+sw} 0" stroke="#fcc419" stroke-width="18" stroke-linecap="round"/>`; }
  g+=`<ellipse cx="0" cy="-240" rx="170" ry="80" fill="url(#giraffeg)" stroke="${OL}" stroke-width="8"/>`;
  g+=`<path d="M120 -280 Q170 -450 200 -560" stroke="${OL}" stroke-width="56" stroke-linecap="round" fill="none"/><path d="M120 -280 Q170 -450 200 -560" stroke="#fcc419" stroke-width="42" stroke-linecap="round" fill="none"/>`;
  for(const [px,py,r] of [[-60,-250,22],[30,-220,18],[-10,-280,16],[80,-260,15],[150,-380,14],[175,-470,13],[-110,-230,14]]) g+=`<circle cx="${px}" cy="${py}" r="${r}" fill="#a6590f" opacity=".75"/>`;
  g+=tr(210,-590+chew*.3,1,15,`<ellipse cx="30" cy="0" rx="75" ry="44" fill="url(#giraffeg)" stroke="${OL}" stroke-width="8"/><path d="M-10 -40 L-14 -80 M20 -42 L22 -82" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><circle cx="-14" cy="-86" r="10" fill="#a6590f" stroke="${OL}" stroke-width="4"/><circle cx="22" cy="-88" r="10" fill="#a6590f" stroke="${OL}" stroke-width="4"/><circle cx="30" cy="-12" r="9" fill="${OL}"/><circle cx="33" cy="-15" r="3" fill="#fff"/><path d="M88 10 Q${100} ${20+chew} 80 26" stroke="${OL}" stroke-width="6" fill="none"/>`+(o.yuck?`<path d="M60 25 q10 10 20 0" stroke="#2f9e44" stroke-width="8" fill="none"/>`:""));
  return tr(x,y,s,0,o.flip?`<g transform="scale(-1 1)">${g}</g>`:g); }
function gas(t,x,y,k){ let g=""; for(let i=0;i<6;i++){ const p=(t*.25+i/6)%1; g+=`<circle cx="${x+p*620}" cy="${y-Math.sin(p*3+i)*60}" r="${70+50*p}" fill="url(#gasg)" opacity="${k*(1-p*.4)}"/>`; } return g; }
function bitter(x,y,k){ return pop5(x,y,k,`<g filter="url(#ds)"><rect x="${x-110}" y="${y-44}" width="220" height="70" rx="35" fill="#2f9e44" stroke="${OL}" stroke-width="6"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Marker" font-size="40" fill="#fff">BITTER!</text></g>`); }
function wind(t,y){ let g=""; for(let i=0;i<5;i++){ const x=((t*260+i*260)%1400)-200; g+=`<path d="M${x} ${y+i*60} q60 -30 120 0 t120 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`; } return g; }
window.render=function(t){
  const beats=[
  sbeat(0,(t)=>({w:savanna(t)+acacia2(280,1290,1.05,t)+acacia2(820,1290,.95,t)+gas(t,300,800,1)+shk(560,t,{s:1}),top:sov0(t,1500,"TREES TALK?!",130,"#d0bfff")}),{z:1.02}),
  sbeat(1,(t)=>{ const tn=WF(1,"tannins"); return {w:savanna(t)+acacia2(380,1290,1.2,t,{bitten:1})+giraffe2(760,1290,1,t,{eat:1,flip:1,yuck:t>tn}),top:sov(t,1,"giraffe",560,"GIRAFFE MUNCHES...",88,"#fff")+bitter(380,820,vis(t,tn))+sov(t,1,"tannins",1500,"BITTER TANNINS!",108,"#8ce99a")}; }),
  sbeat(2,(t)=>{ const g_=WF(2,"gas"); return {w:savanna(t)+acacia2(200,1290,.9,t,{bitten:1})+acacia2(880,1290,.8,t)+gas(t,250,820,clamp((t-g_)*2))+wind(t,600),top:sov(t,2,"ethylene",560,"ETHYLENE GAS",110,"#d0bfff")+sov(t,2,"wind",1500,"DRIFTS ON THE WIND",96,"#fff")}; }),
  sbeat(3,(t)=>{ const b=WF(3,"bitter"); return {w:savanna(t)+acacia2(300,1290,.95,t)+acacia2(780,1290,.95,t)+bitter(300,820,vis(t,b))+bitter(780,820,vis(t,b+.2))+giraffe2(1180-clamp((t-S(3))/4)*200,1300,.7,t,{walk:1,flip:1}),top:sov(t,3,"before",1500,"BEFORE THE GIRAFFE ARRIVES!",80,"#ffd43b")}; }),
  sbeat(4,(t)=>({w:savanna(t)+wind(t,700)+acacia2(220,1290,.85,t)+giraffe2(lerp(500,700,clamp((t-S(4))/4)),1300,.9,t,{walk:1}),top:sov(t,4,"wind",560,"WALK INTO THE WIND",100,"#fff")+sov(t,4,"message",1500,"BEAT THE MESSAGE!",108,"#ffd43b")})),
  sbeat(5,(t)=>({w:meadow(t)+narr(300,t,"point")+scep(780,t,"think"),top:sov(t,5,"know",420,"DID YOU KNOW?",110,"#ffd43b")+sfollow(t,5)})),
  ];
  srun(t,beats,["THESE TREES","WARN EACH OTHER","#8ce99a"],XD);
};
