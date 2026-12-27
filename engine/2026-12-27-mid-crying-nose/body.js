// Why your nose runs when you cry — SHADED STYLE (2026-12-27 remake)
function drop(x,y,s,o){ return tr(x,y,s||1,0,`<path d="M0 -30 Q22 0 0 22 Q-22 0 0 -30Z" fill="url(#tearg)" stroke="${OL}" stroke-width="4" opacity="${o===undefined?1:o}"/><circle cx="-6" cy="0" r="5" fill="#fff"/>`); }
function tears(t,x,y,n,sp){ let g=""; for(let i=0;i<n;i++){ const p=(t*(sp||1.2)+i/n)%1; g+=drop(x+Math.sin(i*2)*12, y+p*260, .9, 1-p*.6); } return g; }
function bigFace(t,o){ o=o||{}; let g=`<circle cx="540" cy="1000" r="400" fill="url(#head)" stroke="${OL}" stroke-width="14"/><ellipse cx="400" cy="760" rx="80" ry="45" fill="#fff" opacity=".85"/>`;
  g+=`<path d="M300 880 Q420 800 520 890 Q420 950 300 880Z" fill="#fff" stroke="${OL}" stroke-width="9"/><circle cx="410" cy="880" r="38" fill="#4dabf7" stroke="${OL}" stroke-width="6"/><circle cx="410" cy="880" r="18" fill="${OL}"/><circle cx="398" cy="868" r="8" fill="#fff"/>`;
  g+=`<path d="M780 880 Q690 820 610 885" stroke="${OL}" stroke-width="9" fill="none"/>`;
  g+=`<path d="M540 900 Q520 1050 470 1130 Q540 1170 610 1130" fill="none" stroke="${OL}" stroke-width="10"/><ellipse cx="500" cy="1128" rx="16" ry="10" fill="${OL}"/><ellipse cx="580" cy="1128" rx="16" ry="10" fill="${OL}"/>`;
  g+=`<path d="M440 1250 Q540 1300 640 1250" stroke="${OL}" stroke-width="10" fill="none"/>`;
  if(o.holes){ const k=o.holes; g+=`<circle cx="515" cy="888" r="${9+6*k}" fill="${OL}"/><circle cx="515" cy="888" r="${36*k}" fill="none" stroke="#fa5252" stroke-width="8"/>`; }
  if(o.duct){ const d="M515 892 Q560 960 548 1040 Q540 1090 505 1120"; g+=`<path d="${d}" stroke="${OL}" stroke-width="30" fill="none" stroke-linecap="round" opacity="${o.duct}"/><path d="${d}" stroke="#a5d8ff" stroke-width="18" fill="none" stroke-linecap="round" opacity="${o.duct}"/><path d="${d}" stroke="#1c7ed6" stroke-width="10" fill="none" stroke-dasharray="14 22" stroke-dashoffset="${-t*120}" stroke-linecap="round" opacity="${o.duct}"/>`; }
  if(o.flow){ for(let i=0;i<4;i++){ const p=(t*.8+i/4)%1; g+=drop(lerp(400,512,p),lerp(905,890,p),.6); } }
  if(o.cry){ g+=tears(t,340,930,4,1.3)+tears(t,700,920,4,1.1)+`<path d="M505 1140 Q500 ${1180+Math.abs(Math.sin(t*2))*60} 505 ${1200+Math.abs(Math.sin(t*2))*60}" stroke="#74c0fc" stroke-width="22" stroke-linecap="round"/>`; }
  return g; }
function tissue(x,y,t){ return tr(x,y,1,Math.sin(t*4)*6,`<path d="M-50 -40 Q0 -80 50 -40 L40 40 L-40 40Z" fill="#fff" stroke="${OL}" stroke-width="6"/>`); }
window.render=function(t){
  const EXTRA3=`<radialGradient id="tearg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e7f5ff"/><stop offset="1" stop-color="#339af0"/></radialGradient>`;
  const beats=[
  sbeat(0,(t)=>({w:room(t)+scep(540,t,"face",{face:"shock",s:1.45,y:1760,squash:Math.abs(Math.sin(t*10))*.05})+tears(t,480,965,3,1.4)+tears(t,600,965,3,1.2)+`<path d="M545 1010 Q541 ${1050+Math.abs(Math.sin(t*2))*40} 545 1100" stroke="#74c0fc" stroke-width="20" stroke-linecap="round"/>`,top:sov0(t,1500,"WHY DOES YOUR NOSE RUN?",88,"#fff")})),
  sbeat(1,(t)=>{ const h=WF(1,"holes"); return {w:room(t,{frame:false,plant:false})+bigFace(t,{flow:1,holes:clamp((t-h)*3)}),top:sov(t,1,"holes",1500,"TINY HOLES!",120,"#ffd43b")+sov(t,1,"tears",560,"TEARS: ALL DAY, EVERY DAY",70,"#fff")}; },{z:1.02}),
  sbeat(2,(t)=>{ const du=WF(2,"duct"); return {w:room(t,{frame:false,plant:false})+bigFace(t,{holes:1,duct:clamp((t-du)*2),flow:1}),top:sov(t,2,"duct",560,"A TINY TUBE...",90,"#fff")+sov(t,2,"nose",1500,"STRAIGHT INTO YOUR NOSE",84,"#ffd43b")}; },{z:1.02}),
  sbeat(3,(t)=>({w:room(t,{frame:false,plant:false})+bigFace(t,{holes:1,duct:1,cry:1}),top:sov(t,3,"much",1500,"TOO MUCH TO DRAIN!",104,"#ff8787")}),{z:1.04}),
  sbeat(4,(t)=>{ const n=WF(4,"crying"); return {w:room(t)+tr(540,1050,1.5,0,`<path d="M0 -200 Q-40 0 -120 80 Q0 140 120 80 Q40 0 0 -200Z" fill="url(#head)" stroke="${OL}" stroke-width="10"/><ellipse cx="-50" cy="80" rx="20" ry="12" fill="${OL}"/><ellipse cx="50" cy="80" rx="20" ry="12" fill="${OL}"/><circle cx="-30" cy="-20" r="10" fill="${OL}"/><circle cx="30" cy="-20" r="10" fill="${OL}"/><path d="M-25 30 Q0 15 25 30" stroke="${OL}" stroke-width="6" fill="none"/>`)+(t>n?tears(t,500,1050,3,1.3)+tears(t,580,1050,3,1.1):""),top:sov(t,4,"crying",1500,"YOUR NOSE IS CRYING TOO",84,"#fff")}; },{z:1.08}),
  sbeat(5,(t)=>({w:meadow(t)+narr(320,t,"point")+scep(760,t,"hold")+tissue(760,1360,t),top:sov(t,5,"know",420,"DID YOU KNOW THAT?",90,"#ffd43b")+sov(t,5,"send",1500,"SEND TO A FILM-CRIER",84,"#fff")+sfollow(t,5)})),
  ];
  srun(t,beats,["WHY YOUR NOSE RUNS","WHEN YOU CRY"]);
  // add the extra gradient once
  const s=document.getElementById("s"); s.innerHTML=s.innerHTML.replace("</defs>",EXTRA3+"</defs>");
};
