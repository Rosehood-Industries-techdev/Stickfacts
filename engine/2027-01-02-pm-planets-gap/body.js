// Planets fit between Earth and Moon (average distance) — NEW RECIPE (2027-01-02): calm frame 1, dry voice D, loop ending.
window.CALM=true;
const XD=`<radialGradient id="earthb" cx=".4" cy=".25" r=".8"><stop offset="0" stop-color="#74c0fc"/><stop offset=".6" stop-color="#1c7ed6"/><stop offset="1" stop-color="#0b3d91"/></radialGradient><radialGradient id="moong" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f8f9fa"/><stop offset="1" stop-color="#868e96"/></radialGradient>`
 +[["mer","#ced4da","#495057"],["ven","#fff3bf","#e0a526"],["mar","#ffa8a8","#c92a2a"],["jup","#ffe8cc","#d9480f"],["sat","#fff3bf","#c2a35a"],["ura","#c3fae8","#0ca678"],["nep","#a5d8ff","#1864ab"]].map(([id,a,b])=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join("");
const X0=620, TOP=520, BOT=1640, KM=(BOT-TOP)/384400;
const PL=[["mer",4879],["ven",12104],["mar",6779],["jup",139820],["sat",116460],["ura",50724],["nep",49244]];
function sp(t){ let g=`<rect x="-300" y="-300" width="1680" height="2520" fill="url(#spaceg)"/>`; for(let i=0;i<70;i++){ const x=(i*137)%1500-200, y=(i*251)%2200-150, tw=.5+.5*Math.sin(t*3+i); g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.6}" fill="#fff" opacity="${.3+.7*tw}"/>`; } return g; }
function earth(){ return `<circle cx="${X0}" cy="${BOT+620}" r="620" fill="url(#earthb)" stroke="${OL}" stroke-width="12"/><path d="M${X0-300} ${BOT+120} q80 -60 160 -20 q60 40 140 0 q40 -20 60 30 l-60 60 q-120 30 -300 -70z" fill="#51cf66" stroke="${OL}" stroke-width="7"/><ellipse cx="${X0-180}" cy="${BOT+70}" rx="120" ry="26" fill="#fff" opacity=".35"/>`; }
function moon(){ const r=60; return `<circle cx="${X0}" cy="${TOP-r}" r="${r}" fill="url(#moong)" stroke="${OL}" stroke-width="8"/><circle cx="${X0-18}" cy="${TOP-r-10}" r="12" fill="#adb5bd"/><circle cx="${X0+20}" cy="${TOP-r+16}" r="8" fill="#adb5bd"/>`; }
// stack planets upward from Earth; k[i] = 0..1 visibility (drop-in), hi = index to glow
function stack(t,ks,hi){ let y=BOT, g=""; PL.forEach(([id,d],i)=>{ const r=d*KM/2, cy=y-r, k=ks[i]; y-=d*KM; if(k<=0) return; const dy=(1-ease(k))*-500;
  let p=`<circle cx="0" cy="0" r="${r}" fill="url(#${id})" stroke="${OL}" stroke-width="${Math.max(3,Math.min(8,r/8))}"/>`;
  if(id==="jup") p+=[-.5,-.15,.25,.55].map(f=>`<path d="M${-r*Math.sqrt(1-f*f)} ${r*f} L${r*Math.sqrt(1-f*f)} ${r*f}" stroke="#d9480f" stroke-width="${r*.09}" opacity=".6"/>`).join("")+`<ellipse cx="${r*.35}" cy="${r*.32}" rx="${r*.18}" ry="${r*.1}" fill="#c92a2a" opacity=".7"/>`;
  if(id==="sat") p=`<ellipse rx="${r*2}" ry="${r*.42}" fill="none" stroke="${OL}" stroke-width="16"/><ellipse rx="${r*2}" ry="${r*.42}" fill="none" stroke="#e9c46a" stroke-width="9"/>`+p+`<path d="M${-r*2} 0 A${r*2} ${r*.42} 0 0 0 ${r*2} 0" fill="none" stroke="#e9c46a" stroke-width="9"/>`;
  p+=`<ellipse cx="${-r*.35}" cy="${-r*.4}" rx="${r*.3}" ry="${r*.16}" fill="#fff" opacity=".45"/>`;
  if(hi===i) p=`<circle r="${r*1.25}" fill="#ffd43b" opacity="${.25+.15*Math.sin(t*6)}"/>`+p;
  g+=`<g transform="translate(${X0} ${cy+dy})" opacity="${clamp(k*3)}">${p}</g>`; }); return g; }
function arrow(k){ const y1=BOT-(BOT-TOP)*k; return `<path d="M940 ${BOT} L940 ${y1}" stroke="#fff" stroke-width="10" stroke-dasharray="26 16"/><path d="M915 ${y1+30} L940 ${y1} L965 ${y1+30}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`; }
const ALL=[1,1,1,1,1,1,1];
window.render=function(t){
  const names=["mercury","venus","mars","jupiter","saturn","uranus","neptune"];
  const beats=[
  sbeat(0,(t)=>({w:sp(t)+moon()+stack(t,ALL)+earth()+narr(200,t,"point",{s:.55})}),{z:1.0,dz:.04,cy:1000}),
  sbeat(1,(t)=>{ const k=ease(prog(t,WF(1,"moon")-.2,WF(1,"384000")+.5)); return {w:sp(t)+moon()+earth()+arrow(k)+narr(200,t,"point",{s:.55})+(t<WF(1,"moon")?scep(420,t,"think",{s:.5}):""),top:big(540,1000,Math.round(384000*k).toLocaleString("en")+" KM",96,"#fff")}; },{z:1.0,dz:.03,cy:1000}),
  sbeat(2,(t)=>{ const a0=WF(2,"seven"), a1=WF(2,"380000"); const ks=names.map((n,i)=>clamp((t-lerp(a0,a1,i/6))/.45)); const sum=Math.round(PL.reduce((a,[_,d],i)=>a+d*ease(ks[i]),0)); return {w:sp(t)+moon()+stack(t,ks)+earth()+narr(200,t,"point",{s:.55}),top:big(250,760,sum.toLocaleString("en")+" KM",64,"#ffd43b")}; },{z:1.0,dz:.03,cy:1000}),
  sbeat(3,(t)=>{ const j=WF(3,"jupiter"); return {w:sp(t)+moon()+stack(t,ALL,t>j?3:-1)+earth()+narr(200,t,"point",{s:.55}),top:(t<j?big(880,TOP+30,"SPARE",54,"#8ce99a"):big(250,1250,"OVER 1/3",76,"#ffd43b",vis(t,j)))}; },{z:1.0,dz:.03,cy:1000}),
  sbeat(4,(t)=>({w:sp(t)+moon()+stack(t,ALL)+earth()+narr(200,t,"point",{s:.55})}),{z:1.0,dz:.04,cy:1000}),
  ];
  srun(t,beats,["EVERY OTHER PLANET FITS","BETWEEN US & THE MOON?!","#ffd43b"],XD);
};
