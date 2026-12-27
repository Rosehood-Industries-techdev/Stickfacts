// Weird Animal Fact #5: crows — SHADED STYLE (2026-12-27 remake)
const XD=`<radialGradient id="crowg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5c6b8a"/><stop offset=".5" stop-color="#2b3045"/><stop offset="1" stop-color="#0d0f1a"/></radialGradient><radialGradient id="maskg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffe3e3"/><stop offset="1" stop-color="#e03131"/></radialGradient>`;
function scrow(x,y,s,t,o){ o=o||{}; const fl=o.flap?Math.sin(t*14)*30:0, caw=o.caw&&Math.sin(t*8)>0; let g=`<ellipse cx="0" cy="70" rx="90" ry="14" fill="#000" opacity=".25" filter="url(#blur)"/>`;
  g+=`<path d="M-40 40 L-50 70 M10 40 L5 70" stroke="${OL}" stroke-width="8"/><path d="M-120 0 L-190 -30 L-180 20Z" fill="url(#crowg)" stroke="${OL}" stroke-width="6"/>`;
  g+=`<ellipse cx="-10" cy="0" rx="110" ry="65" fill="url(#crowg)" stroke="${OL}" stroke-width="7"/>`;
  g+=`<g transform="rotate(${-fl} -30 -20)"><path d="M-30 -20 Q-110 -70 -150 10 Q-80 10 -30 -20Z" fill="url(#crowg)" stroke="${OL}" stroke-width="6"/><path d="M-60 -30 Q-100 -40 -120 -10" stroke="#8a96b8" stroke-width="5" fill="none"/></g>`;
  g+=`<circle cx="85" cy="-45" r="52" fill="url(#crowg)" stroke="${OL}" stroke-width="7"/><path d="M128 ${caw?-60:-52} L190 -42 L128 ${caw?-26:-34}Z" fill="#495057" stroke="${OL}" stroke-width="5"/>`;
  g+=`<circle cx="100" cy="-55" r="12" fill="#fff"/><circle cx="103" cy="-55" r="6" fill="${OL}"/>`+(o.angry?`<path d="M80 -78 L118 -66" stroke="#fff" stroke-width="7"/>`:"")+`<path d="M50 -80 Q75 -95 100 -88" stroke="#8a96b8" stroke-width="5" fill="none"/>`;
  return tr(x,y,s,0,o.flip?`<g transform="scale(-1 1)">${g}</g>`:g); }
function mask(x,y,s){ return tr(x,y,s,0,`<path d="M-90 -60 Q0 -110 90 -60 Q110 40 0 90 Q-110 40 -90 -60Z" fill="url(#maskg)" stroke="${OL}" stroke-width="8"/><ellipse cx="-38" cy="-10" rx="22" ry="14" fill="${OL}"/><ellipse cx="38" cy="-10" rx="22" ry="14" fill="${OL}"/><path d="M-30 45 Q0 30 30 45" stroke="${OL}" stroke-width="7" fill="none"/>`); }
function stick(x,y,s,k){ return tr(x,y,s,-20,`<path d="M0 0 L0 -200 ${k?"Q0 -240 30 -230":""}" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 0 L0 -200 ${k?"Q0 -240 30 -230":""}" stroke="#b07a46" stroke-width="10" fill="none" stroke-linecap="round"/>`); }
function gift(x,y,s,t){ return tr(x,y,s,Math.sin(t*3)*5,`<circle r="34" fill="url(#gold)" stroke="${OL}" stroke-width="6"/><path d="M-10 -14 l10 -8 l10 8" stroke="#fff" stroke-width="5" fill="none"/><path d="M50 -40 l10 -20 M60 0 l20 0 M50 40 l10 20" stroke="#fcc419" stroke-width="6" stroke-linecap="round"/>`); }
window.render=function(t){
  const beats=[
  sbeat(0,(t)=>({w:meadow(t)+shk(540,t,{s:1.15})+scrow(230,980,.9,t,{caw:1,angry:1})+scrow(850,940,.9,t,{caw:1,angry:1,flip:1})+scrow(560,760,.7,t,{flap:1}),top:sov0(t,1500,"THEY REMEMBER YOU",104,"#ff8787")}),{z:1.02}),
  sbeat(1,(t)=>{ const m=WF(1,"mask"), y=WF(1,"years"); return {w:meadow(t)+narr(400,t,"up",{talk:false})+(t>m?mask(400,1110,1):"")+(t>y?scrow(800,1000,.9,t,{caw:1,angry:1,flip:1})+scrow(700,820,.7,t,{caw:1,angry:1,flip:1}):""),top:snum(t,1)+sov(t,1,"mask",560,"THE SCARY MASK",100,"#fff")+sov(t,1,"scolded",1500,"YEARS LATER: STILL ANGRY!",84,"#ffd43b")}; }),
  sbeat(2,(t)=>{ const tg=WF(2,"taught"); return {w:meadow(t)+scrow(230,1010,1,t,{caw:1})+scrow(560,940,1,t,{caw:t>tg})+scrow(870,1010,1,t,{caw:t>tg+.3,flip:1}),top:snum(t,2)+sov(t,2,"never",560,"NEVER EVEN CAUGHT",96,"#fff")+sov(t,2,"taught",1500,"THEY TEACH EACH OTHER!",90,"#ffd43b")}; }),
  sbeat(3,(t)=>{ const h=WF(3,"hooks"); return {w:meadow(t)+scrow(420,1100,1.1,t)+stick(650,1250,1,t>h),top:snum(t,3)+sov(t,3,"tools",560,"TOOL MAKERS",110,"#fff")+sov(t,3,"hooks",1500,"BENDS STICKS INTO HOOKS",84,"#ffd43b")}; }),
  sbeat(4,(t)=>({w:meadow(t,{path:false})+tr(540,1240,1,0,`<ellipse rx="90" ry="22" fill="#000" opacity=".3"/>`)+scrow(540,1210,.7,t,{flip:1})+scrow(260,1100,.75,t)+scrow(820,1100,.75,t,{flip:1})+scrow(400,900,.6,t,{flap:1}),top:snum(t,4)+sov(t,4,"danger",1500,"LEARNING THE DANGER",92,"#fff")})),
  sbeat(5,(t)=>{ const g_=WF(5,"gifts"); return {w:meadow(t)+narr(300,t,"hold")+scrow(760,1100,1,t,{flip:1})+(t>g_?gift(560,1300,1,t):""),top:snum(t,5)+sov(t,5,"gifts",1500,"LITTLE GIFTS!",120,"#ffd43b")}; }),
  sbeat(6,(t)=>({w:meadow(t)+scrow(800,900,.8,t,{flip:1})+narr(320,t,"point")+scep(760,t,"hips"),top:sov(t,6,"nice",420,"BE NICE TO CROWS",100,"#ffd43b")+sfollow(t,6)})),
  ];
  srun(t,beats,["CROWS REMEMBER","YOUR FACE","#ff8787"],XD);
};
