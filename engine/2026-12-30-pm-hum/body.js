// You can't hum with your nose pinched — SHADED STYLE (2026-12-27 remake)
function notes(t,x,y,k){ let g=""; for(let i=0;i<4;i++){ const p=(t*.7+i/4)%1; g+=tr(x+p*260,y-p*300+Math.sin(t*4+i)*20,1,0,`<g opacity="${k*(1-p)}"><ellipse cx="0" cy="0" rx="26" ry="20" fill="#9775fa" stroke="${OL}" stroke-width="6"/><path d="M24 0 L24 -90 L60 -70" stroke="${OL}" stroke-width="8" fill="none"/></g>`); } return g; }
function hface(t,o){ o=o||{}; let g=`<circle cx="540" cy="1000" r="380" fill="url(#head)" stroke="${OL}" stroke-width="14"/><ellipse cx="400" cy="770" rx="80" ry="45" fill="#fff" opacity=".85"/>`;
  g+=`<circle cx="420" cy="900" r="${o.wide?46:34}" fill="${OL}"/><circle cx="660" cy="900" r="${o.wide?46:34}" fill="${OL}"/><circle cx="432" cy="886" r="10" fill="#fff"/><circle cx="672" cy="886" r="10" fill="#fff"/>`;
  g+=`<path d="M540 920 Q510 1040 470 1090 Q540 1130 610 1090" fill="none" stroke="${OL}" stroke-width="12"/>`;
  g+=`<path d="M430 1220 Q540 ${1230+(o.strain?0:20)} 650 1220" stroke="${OL}" stroke-width="12" fill="none"/>`;
  if(o.pinch){ g+=`<path d="M300 1500 L420 1180 L470 1080" stroke="${OL}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M300 1500 L420 1180 L470 1080" stroke="#f1f3f5" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="470" cy="1080" r="32" fill="#f1f3f5" stroke="${OL}" stroke-width="9"/><circle cx="610" cy="1080" r="32" fill="#f1f3f5" stroke="${OL}" stroke-width="9"/>`; }
  if(o.cheeks) g+=`<circle cx="400" cy="1150" r="${50+o.cheeks*20}" fill="#ffa8a8" opacity=".6"/><circle cx="680" cy="1150" r="${50+o.cheeks*20}" fill="#ffa8a8" opacity=".6"/>`;
  return g; }
function airflow(t,blocked){ let g=""; for(let i=0;i<3;i++){ const p=(t*1.2+i/3)%1, x=lerp(540,blocked?560:760,p), y=lerp(1260,blocked?1110:1050,p); g+=`<path d="M${x-30} ${y} q20 -20 40 0 t40 0" stroke="#74c0fc" stroke-width="12" fill="none" stroke-linecap="round" opacity="${1-p}"/>`; } return g+(blocked?`<g filter="url(#ds)"><circle cx="560" cy="1100" r="54" fill="#fa5252" stroke="${OL}" stroke-width="7"/><path d="M530 1070 L590 1130 M590 1070 L530 1130" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>`:""); }
window.render=function(t){
  const beats=[
  sbeat(0,(t)=>({w:room(t,{plant:false})+hface(t,{pinch:1,cheeks:Math.abs(Math.sin(t*3)),strain:1})+notes(t,700,1000,Math.max(0,1-t)),top:sov0(t,1500,"TRY IT NOW!",130,"#ffd43b")}),{z:1.0}),
  sbeat(1,(t)=>{ const h=WF(1,"hum"); return {w:room(t,{plant:false})+hface(t,{pinch:t>WF(1,"pinch")})+notes(t,700,1000,1),top:sov(t,1,"close",560,"MOUTH CLOSED",104,"#fff")+sov(t,1,"pinch",1500,"PINCH + HUM",120,"#ffd43b")}; },{z:1.0}),
  sbeat(2,(t)=>({w:room(t,{plant:false})+hface(t,{pinch:1,wide:1,cheeks:clamp((t-S(2))*.8)})+notes(t,700,1000,clamp(1-(t-S(2))*.8)),top:sov(t,2,"stops",560,"IT STOPS, RIGHT?",104,"#ff8787")}),{z:1.0}),
  sbeat(3,(t)=>{ const bl=WF(3,"block"); return {w:room(t,{plant:false})+hface(t,{pinch:t>bl})+airflow(t,t>bl),top:sov(t,3,"nose",560,"HUMMING = AIR OUT YOUR NOSE",76,"#a5d8ff")+sov(t,3,"nowhere",1500,"NOWHERE TO GO!",116,"#ff8787")}; },{z:1.0}),
  sbeat(4,(t)=>({w:meadow(t)+narr(300,t,"point")+scep(780,t,"face",{face:"shock"}),top:sov(t,4,"try",420,"DID YOU JUST TRY IT?",92,"#ffd43b")+sfollow(t,4)})),
  ];
  srun(t,beats,["YOU CAN'T HUM WITH","YOUR NOSE PINCHED","#d0bfff"]);
};
