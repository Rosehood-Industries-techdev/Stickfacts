// TEST (2027-01-01): new recipe. Calm, clear frame 1 (no burst), hook = title = first line, ~20 s, old voice, loop ending.
window.CALM=true;
const XD=`<radialGradient id="venusg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff3bf"/><stop offset=".55" stop-color="#f2c94c"/><stop offset="1" stop-color="#b7791f"/></radialGradient><radialGradient id="sung" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff9db"/><stop offset=".6" stop-color="#ffd43b"/><stop offset="1" stop-color="#f08c00"/></radialGradient><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8590c"/><stop offset=".6" stop-color="#ffa94d"/><stop offset="1" stop-color="#ffe066"/></linearGradient><linearGradient id="vground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a35b"/><stop offset="1" stop-color="#8a5a2b"/></linearGradient>`;
// Venus with a clock face: the hand creeps (one spin = very slow)
function venus(x,y,s,t,o){ o=o||{}; const a=o.hand===undefined?t*4:o.hand; let g=`<circle r="300" fill="url(#venusg)" stroke="${OL}" stroke-width="12"/>`;
  g+=[[-120,-140,90,26],[60,-40,140,30],[-60,120,120,24],[150,150,70,20]].map(([cx,cy,rx,ry])=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e0a526" opacity=".55"/>`).join("");
  g+=`<ellipse cx="-110" cy="-170" rx="90" ry="40" fill="#fff" opacity=".45" transform="rotate(-25 -110 -170)"/>`;
  if(o.clock!==false){ g+=`<circle r="150" fill="#fff" fill-opacity=".9" stroke="${OL}" stroke-width="9"/>`+[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>{const q=k*Math.PI/6;return `<path d="M${Math.sin(q)*118} ${-Math.cos(q)*118} L${Math.sin(q)*136} ${-Math.cos(q)*136}" stroke="${OL}" stroke-width="${k%3?5:9}" stroke-linecap="round"/>`;}).join("")+`<path d="M0 0 L0 -70" stroke="${OL}" stroke-width="14" stroke-linecap="round" transform="rotate(${a})"/><path d="M0 0 L0 -105" stroke="#e03131" stroke-width="8" stroke-linecap="round" transform="rotate(${a*1.6+40})"/><circle r="14" fill="${OL}"/>`; }
  if(o.spin){ const sp=o.spin; g+=`<path d="M-330 -60 A340 120 0 0 0 330 -60" fill="none" stroke="#fff" stroke-width="16" stroke-dasharray="40 26" stroke-dashoffset="${sp*t*60}" opacity=".9"/><path d="M${sp>0?330:-330} -60 l${sp>0?-10:10} 50 l${sp>0?-40:40} -40z" fill="#fff" stroke="${OL}" stroke-width="5"/>`; }
  return tr(x,y,s,0,g); }
// calendar pages flying off fast (the year racing by)
function pages(x,y,t,k){ if(k<=.01) return ""; let g=`<g opacity="${k}">`; for(let i=0;i<5;i++){ const p=((t*1.4+i/5)%1), px=x+p*420, py=y-p*520+Math.sin(p*9+i)*40; g+=tr(px,py,.55*(1-p*.4),p*140+i*20,`<rect x="-90" y="-100" width="180" height="200" rx="14" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="-90" y="-100" width="180" height="56" rx="14" fill="#fa5252" stroke="${OL}" stroke-width="8"/><text y="70" text-anchor="middle" font-family="Marker" font-size="90" fill="${OL}">${(i*7+Math.floor(t*6))%31+1}</text>`); } return g+"</g>"; }
function sunb(x,y,s,t){ let r=""; for(let k=0;k<16;k++){ const a=k*Math.PI/8+t*.3; r+=`<path d="M${Math.cos(a)*130} ${Math.sin(a)*130} L${Math.cos(a)*(185+20*(k%2))} ${Math.sin(a)*(185+20*(k%2))}" stroke="#ffe066" stroke-width="${k%2?10:16}" stroke-linecap="round"/>`; } return tr(x,y,s,0,r+`<circle r="120" fill="url(#sung)" stroke="${OL}" stroke-width="9"/><ellipse cx="-40" cy="-45" rx="40" ry="22" fill="#fff" opacity=".6"/>`); }
function counter(x,y,n,lab,col){ return big(x,y,`${n} ${lab}`,110,col||"#ffd43b"); }
function bar(x,y,w,k,lab,col){ return `<g filter="url(#ds)"><rect x="${x}" y="${y}" width="${w}" height="70" rx="35" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="${x+6}" y="${y+6}" width="${Math.max(0,(w-12)*k)}" height="58" rx="29" fill="${col}"/></g>`+big(x-20,y+56,lab,60,"#fff").replace('text-anchor="middle"','text-anchor="end"'); }
function sp(t){ let g=`<rect x="-300" y="-300" width="1680" height="2520" fill="url(#spaceg)"/>`; for(let i=0;i<70;i++){ const x=(i*137)%1500-200, y=(i*251)%2200-150, tw=.5+.5*Math.sin(t*3+i); g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.6}" fill="#fff" opacity="${.3+.7*tw}"/>`; } return g; }
window.render=function(t){
  const beats=[
  // frame 1: the odd thing is already happening: Venus's clock barely moves while a year of pages flies past
  sbeat(0,(t)=>({w:sp(t)+venus(560,920,.9,t)+pages(700,1200,t,1)+narr(250,t,"point",{s:.8})}),{z:1.0,dz:.05}),
  // sceptic doubts it; the spin counter runs to 243
  sbeat(1,(t)=>{ const a=WF(1,"243"), n=Math.round(243*ease(prog(t,WF(1,"spin"),a+.3))); return {w:sp(t)+venus(540,900,.8,t,{spin:.35})+narr(250,t,"up",{s:.8})+shk(830,t,{s:.8}),top:counter(540,1480,n,"DAYS","#ffd43b")+sov(t,1,"impossible",560,"ONE SPIN",110,"#fff")}; }),
  // orbit: Venus laps the Sun in 225 days, the spin bar is still not full
  sbeat(2,(t)=>{ const a=WF(2,"225"), k=ease(prog(t,S(2),a+.4)), q=-Math.PI/2+k*2*Math.PI; return {w:sp(t)+`<ellipse cx="540" cy="1000" rx="400" ry="400" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="18 18" opacity=".6"/>`+sunb(540,1000,.9,t)+narr(170,t,"point",{s:.7})+venus(540+Math.cos(q)*400,1000+Math.sin(q)*400,.32,t,{clock:false}),top:counter(540,1550,Math.round(225*k),"DAYS","#74c0fc")+sov(t,2,"trip",560,"ONE LAP OF THE SUN",96,"#fff")}; }),
  // surface: the Sun rises in the WEST
  sbeat(3,(t)=>{ const w=WF(3,"west"), k=ease(prog(t,WF(3,"rises")-.3,w+.6)); return {w:`<rect x="-300" y="-300" width="1680" height="1600" fill="url(#vsky)"/>`+sunb(230,1250-k*420,.9,t)+`<path d="M-300 1250 Q200 1180 540 1240 Q900 1300 1380 1220 L1380 2220 L-300 2220Z" fill="url(#vground)" stroke="${OL}" stroke-width="8"/>`+narr(760,t,"point")+big(190,1420,"WEST",90,"#fff")+big(900,1420,"EAST",70,"#ffd8a8",.7),top:sov(t,3,"backwards",560,"IT SPINS BACKWARDS",96,"#ffd43b")}; },{cy:1200}),
  // loop: year bar full, day bar not: back to the clock on frame 1
  sbeat(4,(t)=>{ const y=ease(prog(t,S(4),WF(4,"year")+.3)), d=.93*ease(prog(t,WF(4,"before"),WF(4,"day")+.4)); return {w:sp(t)+venus(600,900,.7,t)+pages(720,1150,t,.6)+narr(150,t,"point",{s:.62}),top:bar(360,1420,620,y,"YEAR","#40c057")+bar(360,1540,620,d,"DAY","#fa5252")}; }),
  ];
  srun(t,beats,["A DAY ON VENUS","OUTLASTS ITS YEAR?!","#ffd43b"],XD);
};
