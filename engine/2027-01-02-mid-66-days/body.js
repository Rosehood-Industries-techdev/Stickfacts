// Habits take ~66 days (Lally et al. 2009, UCL) — NEW RECIPE (2027-01-02): calm frame 1, old voice, loop ending.
window.CALM=true;
const XD=`<radialGradient id="pg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dee2e6"/></radialGradient>`;
// big calendar page showing a number; cross = 0..1 draws a red X over it
function cpage(x,y,s,num,col,cross,k){ k=k===undefined?1:k; if(k<=.01) return ""; let g=`<rect x="-180" y="-200" width="360" height="400" rx="26" fill="url(#pg)" stroke="${OL}" stroke-width="10"/><rect x="-180" y="-200" width="360" height="110" rx="26" fill="${col}" stroke="${OL}" stroke-width="10"/><circle cx="-100" cy="-200" r="16" fill="${OL}"/><circle cx="100" cy="-200" r="16" fill="${OL}"/><text y="-122" text-anchor="middle" font-family="Marker" font-size="58" fill="#fff">DAY</text><text y="130" text-anchor="middle" font-family="Marker" font-size="210" fill="${OL}">${num}</text>`;
  if(cross>0){ const c=clamp(cross*2), d=clamp(cross*2-1); g+=`<path d="M-140 -60 L${-140+280*c} ${-60+240*c}" stroke="#e03131" stroke-width="30" stroke-linecap="round"/>`+(d>0?`<path d="M140 -60 L${140-280*d} ${-60+240*d}" stroke="#e03131" stroke-width="30" stroke-linecap="round"/>`:""); }
  return pop5(x,y,k,tr(x,y,s,0,g)); }
function crowd(t,n,k){ let g=`<rect x="110" y="740" width="860" height="700" rx="30" fill="#fff" stroke="${OL}" stroke-width="9" opacity=".95"/>`; for(let i=0;i<n;i++){ const c=i%12, r=Math.floor(i/12), x=170+c*68, y=830+r*80, v=clamp(k*n-i); if(v<=0) continue; g+=`<g opacity="${v}"><circle cx="${x}" cy="${y-26+Math.sin(t*3+i)*3}" r="20" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M${x} ${y-6} L${x} ${y+28} M${x-18} ${y+8} L${x+18} ${y+8}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/></g>`; } return g; }
function pbar(y,k,lab,col,mark){ let g=`<g filter="url(#ds)"><rect x="120" y="${y}" width="840" height="90" rx="45" fill="#fff" stroke="${OL}" stroke-width="9"/><rect x="132" y="${y+12}" width="${Math.max(0,816*k)}" height="66" rx="33" fill="${col}"/></g>`; if(mark!==undefined) g+=`<path d="M${132+816*mark} ${y-20} L${132+816*mark} ${y+110}" stroke="${OL}" stroke-width="8" stroke-dasharray="14 10"/>`; return g+big(540,y-40,lab,70,"#fff"); }
window.render=function(t){
  const beats=[
  // frame 1: DAY 21 crossed out, DAY 66 beside it
  sbeat(0,(t)=>{ const c=WF(0,"takes",1); return {w:room(t)+cpage(330,980,.9,21,"#adb5bd",clamp((t-.3)/.9))+cpage(760,980,.9,66,"#40c057",0,1)+narr(170,t,"point",{s:.6})}; },{z:1.0,dz:.05}),
  // the study: 96 people appear
  sbeat(1,(t)=>{ const f=WF(1,"followed"), n=WF(1,"96"); return {w:room(t)+crowd(t,96,ease(prog(t,f-.2,n+.6)))+narr(150,t,"point",{s:.55})+(t<f?scep(900,t,"think",{s:.6}):""),top:big(540,560,Math.round(96*ease(prog(t,f-.2,n+.6)))+" PEOPLE",120,"#ffd43b")}; }),
  // progress bar fills to "automatic" at day 66, passing the 21 mark
  sbeat(2,(t)=>{ const a=WF(2,"automatic"), k=ease(prog(t,S(2)+.2,a+.2)); return {w:room(t)+pbar(1050,k,"DAY "+Math.round(66*k),"#40c057",21/66)+big(132+816*21/66,1240,"21",60,"#adb5bd")+(t>a?big(540,900,"AUTOMATIC ✓",110,"#8ce99a",vis(t,a)):"")+narr(170,t,"point",{s:.6})}; }),
  // some took 254 days; a missed day is just one X on a long calendar
  sbeat(3,(t)=>{ const r=WF(3,"ruin"), n=Math.round(254*ease(prog(t,S(3),WF(3,"254")+.4))); let cells=`<rect x="170" y="740" width="740" height="560" rx="30" fill="#fff" stroke="${OL}" stroke-width="9" opacity=".95"/>`; for(let i=0;i<35;i++){ const c=i%7, rw=Math.floor(i/7), x=250+c*96, y=820+rw*96, miss=i===17; cells+=`<rect x="${x-40}" y="${y-40}" width="80" height="80" rx="12" fill="${miss?"#fff":"#b2f2bb"}" stroke="${OL}" stroke-width="5"/>`+(miss&&t>r-.6?`<path d="M${x-24} ${y-24} L${x+24} ${y+24} M${x+24} ${y-24} L${x-24} ${y+24}" stroke="#e03131" stroke-width="10" stroke-linecap="round"/>`:"")+(!miss?`<path d="M${x-20} ${y} L${x-5} ${y+16} L${x+22} ${y-18}" stroke="#2b8a3e" stroke-width="9" fill="none" stroke-linecap="round"/>`:""); }
     return {w:room(t)+cells+narr(130,t,"point",{s:.5}),top:big(540,560,"UP TO "+n+" DAYS",110,"#ffd43b")+(t>r?big(540,1390,"STILL FINE ✓",90,"#8ce99a",vis(t,r)):"")}; }),
  // loop: day 21 of 66
  sbeat(4,(t)=>{ const e=WF(4,"66"); return {w:room(t)+cpage(330,980,.9,21,"#ffa94d",0)+cpage(760,980,.9,66,"#40c057",0,1)+big(545,1010,"OF",80,"#fff",vis(t,WF(4,"of")))+narr(170,t,"point",{s:.6})}; }),
  ];
  srun(t,beats,["A HABIT TAKES","66 DAYS, NOT 21?!","#8ce99a"],XD);
};
