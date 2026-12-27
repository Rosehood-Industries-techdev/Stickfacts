// SAMPLE: shaded cartoon style (owner reference 2026-12-27). Static scene parts in SA (assets.js).
const OL="#1b2a3a";
function tr(x,y,s,r,inner){ return `<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})">${inner}</g>`; }
function big(x,y,str,fs,fill,k){ k=k===undefined?1:k; if(k<=.01) return ""; return `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})"><text x="${x}" y="${y}" text-anchor="middle" font-family="Marker" font-size="${fs}" fill="${fill||"#fff"}" stroke="${OL}" stroke-width="${fs*.18}" paint-order="stroke" stroke-linejoin="round" filter="url(#ds)">${str}</text></g>`; }
function pill(t){ return `<g filter="url(#ds)"><rect x="330" y="40" width="420" height="92" rx="46" fill="${OL}" stroke="#fcc419" stroke-width="7"/><text x="540" y="106" text-anchor="middle" font-family="Marker" font-size="54" fill="#ffd43b">STICK FACTS</text></g>`; }
// shaded stick guy: tubes (dark outline + light core + highlight), gradient head
function sg(o){ const t=o.t, x=o.x, y=o.y, s=o.s||1, b=Math.sin(t*2.2+x)*4, w=o.walk?Math.sin(t*9):0;
  const hip=[0,-210], neck=[0,-470+b], sh=[0,-430+b];
  const legs=[[[-50-w*30,0]],[[50+w*30,0]]];
  const A=o.arms||[[-80,-330,-120,-250],[80,-330,120,-250]];
  let d=`M${neck[0]} ${neck[1]} L${hip[0]} ${hip[1]} M0 ${hip[1]} L${-55-w*35} 0 M0 ${hip[1]} L${55+w*35} 0 M0 ${sh[1]} L${A[0][0]} ${A[0][1]+b} L${A[0][2]} ${A[0][3]+b} M0 ${sh[1]} L${A[1][0]} ${A[1][1]+b} L${A[1][2]} ${A[1][3]+b}`;
  let g=`<ellipse cx="0" cy="8" rx="120" ry="20" fill="#000" opacity=".28" filter="url(#blur)"/>`;
  g+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${OL}" stroke-width="28"/><path d="${d}" stroke="#f1f3f5" stroke-width="15"/><path d="M-3 ${neck[1]+10} L-3 ${hip[1]-6}" stroke="#fff" stroke-width="5"/></g>`;
  const hy=-580+b, sq=o.squash||0;
  g+=`<g transform="translate(0 ${hy}) scale(${1+sq} ${1-sq})"><circle r="112" fill="url(#head)" stroke="${OL}" stroke-width="10"/><ellipse cx="-40" cy="-50" rx="28" ry="17" fill="#fff" opacity=".9"/>`;
  const talk=o.talk&&speaking(t)?Math.abs(Math.sin(t*16)):0, shock=o.face==="shock";
  if(o.who==="narrator"){ g+=`<path d="M-108 -25 Q-105 -135 0 -142 Q105 -135 112 -25Z" fill="url(#cap)" stroke="${OL}" stroke-width="9"/><path d="M90 -30 Q170 -35 195 -8 Q130 2 82 -8Z" fill="#e8590c" stroke="${OL}" stroke-width="8"/><path d="M-68 -95 Q-30 -125 20 -128" stroke="#fff3bf" stroke-width="10" fill="none"/>`;
    const blink=(t%3.1)<.12?.15:1; g+=`<ellipse cx="-30" cy="15" rx="11" ry="${16*blink}" fill="${OL}"/><ellipse cx="30" cy="15" rx="11" ry="${16*blink}" fill="${OL}"/><circle cx="-26" cy="9" r="4" fill="#fff"/><circle cx="34" cy="9" r="4" fill="#fff"/>`;
    g+=talk>.05?`<ellipse cx="0" cy="58" rx="26" ry="${6+talk*16}" fill="#c92a2a" stroke="${OL}" stroke-width="6"/>`:`<path d="M-38 52 Q0 85 40 52" stroke="${OL}" stroke-width="8" fill="none"/>`; }
  else { g+=`<path d="M-20 -105 Q-12 -145 8 -108 M2 -108 Q16 -150 32 -105" stroke="${OL}" stroke-width="8" fill="none"/>`;
    const er=shock?14:10; g+=`<circle cx="-35" cy="8" r="32" fill="#e7f5ff" fill-opacity=".6" stroke="${OL}" stroke-width="8"/><circle cx="35" cy="8" r="32" fill="#e7f5ff" fill-opacity=".6" stroke="${OL}" stroke-width="8"/><path d="M-3 8 L3 8" stroke="${OL}" stroke-width="7"/><circle cx="-32" cy="12" r="${er}" fill="${OL}"/><circle cx="38" cy="12" r="${er}" fill="${OL}"/>`;
    g+=shock?`<path d="M-65 -45 L-15 -60 M15 -60 L65 -45" stroke="${OL}" stroke-width="8"/><ellipse cx="0" cy="68" rx="30" ry="${26+Math.abs(Math.sin(t*12))*8}" fill="#c92a2a" stroke="${OL}" stroke-width="7"/>`:`<path d="M-65 -34 L-12 -20 M12 -20 L65 -36" stroke="${OL}" stroke-width="8"/><path d="M-28 65 Q0 52 32 68" stroke="${OL}" stroke-width="8" fill="none"/>`; }
  g+=`</g>`; return tr(x,y,s,0,o.flip?`<g transform="scale(-1 1)">${g}</g>`:g); }
function flower(x,y,s,t){ let g=`<path d="M0 0 Q-20 300 10 700" stroke="${OL}" stroke-width="22" fill="none"/><path d="M0 0 Q-20 300 10 700" stroke="#2f9e44" stroke-width="12" fill="none"/><path d="M-5 250 Q-140 180 -170 260 Q-90 300 -5 270Z" fill="#40c057" stroke="${OL}" stroke-width="7"/>`;
  for(let k=0;k<10;k++) g+=`<ellipse cx="0" cy="-85" rx="38" ry="88" fill="url(#petal)" stroke="${OL}" stroke-width="6" transform="rotate(${k*36+Math.sin(t)*3})"/>`;
  g+=`<circle r="52" fill="url(#ctr)" stroke="${OL}" stroke-width="7"/><circle cx="-16" cy="-18" r="12" fill="#fff3bf" opacity=".8"/>`; return tr(x,y,s,Math.sin(t*1.3)*2,g); }
function bird(x,y,s,t){ const f=Math.sin(t*80), wy=f*1; let g="";
  for(const [a,op] of [[-55,.25],[-15,.25],[f*40-20,1]]) g+=`<g transform="rotate(${a} -10 -20)" opacity="${op}"><path d="M-10 -20 Q-60 -190 40 -230 Q60 -120 -10 -20Z" fill="url(#wing)" stroke="${OL}" stroke-width="6"/></g>`;
  g+=`<path d="M-120 20 Q-60 -70 60 -40 Q130 -20 120 40 Q60 110 -60 90 Q-130 70 -120 20Z" fill="url(#bbody)" stroke="${OL}" stroke-width="7"/>`;
  g+=`<path d="M-60 50 Q20 100 100 40 Q60 95 -50 85Z" fill="#f8f9fa"/><path d="M60 10 Q100 0 118 30 Q95 55 70 45Z" fill="#e03131" stroke="${OL}" stroke-width="5"/>`;
  g+=`<path d="M-120 30 L-230 60 L-120 55Z" fill="#2b8a3e" stroke="${OL}" stroke-width="6"/><path d="M110 -5 L290 -20 L112 15Z" fill="#495057" stroke="${OL}" stroke-width="5"/>`;
  g+=`<circle cx="78" cy="-14" r="13" fill="${OL}"/><circle cx="82" cy="-18" r="4" fill="#fff"/><path d="M-40 -40 Q0 -60 50 -48" stroke="#b2f2bb" stroke-width="7" fill="none"/>`;
  return tr(x+Math.sin(t*3)*12,y+Math.sin(t*5)*10,s,-4,g); }
function sheart(x,y,s,t){ const p=1+.14*Math.max(0,Math.sin(t*2*Math.PI*3)); return tr(x,y,s*p,0,`<path d="M0 60 C-140 -30 -95 -150 0 -90 C95 -150 140 -30 0 60Z" fill="url(#heartg)" stroke="${OL}" stroke-width="9"/><ellipse cx="-50" cy="-80" rx="22" ry="14" fill="#fff" opacity=".85" transform="rotate(-30 -50 -80)"/>`); }
function clouds(t){ let g=""; for(const [x0,y,s,v] of [[230,600,1.2,8],[620,760,.8,14],[980,900,.6,11],[-20,280,.6,6]]){ const x=((x0+t*v+300)%1500)-300; g+=tr(x,y,s,0,SA.cloud); } return g; }
function sun(t){ let r=""; for(let k=0;k<18;k++){ const a=k*Math.PI/9+t*.15, l=200+40*(k%2)+Math.sin(t*3+k)*12; r+=`<path d="M${860+Math.cos(a)*120} ${600+Math.sin(a)*120} L${860+Math.cos(a)*l} ${600+Math.sin(a)*l}" stroke="#fff3bf" stroke-width="${k%2?14:8}" stroke-linecap="round" opacity=".8"/>`; }
  return `<circle cx="860" cy="600" r="290" fill="url(#sunglow)"/>${r}<circle cx="860" cy="600" r="100" fill="url(#sun)" stroke="#e8590c" stroke-width="8"/><path d="M810 555 Q835 525 875 525" stroke="#fff" stroke-width="10" fill="none" opacity=".8"/>`; }
function meadow(t,o){ o=o||{}; return SA.sky+sun(t)+clouds(t)+SA.hills+(o.fence!==false?SA.fence:"")+tr(990,1250,1,Math.sin(t*1.1)*1.2,SA.treeFar)+SA.ground+(o.path!==false?SA.path:"")+SA.deco+tr(110,1560,1,Math.sin(t*1.3)*1.5,SA.treeNear); }
function burst(h0){ if(!h0) return ""; let L=""; for(let k=0;k<22;k++){ const a=k*2*Math.PI/22+.13, r0=330+40*Math.sin(k*7), r1=r0+150+50*(k%3); L+=`<path d="M${540+Math.cos(a)*r0} ${1000+Math.sin(a)*r0} L${540+Math.cos(a)*r1} ${1000+Math.sin(a)*r1}" stroke="${k%2?"#fff":"#fcc419"}" stroke-width="${10+k%3*5}" stroke-linecap="round"/>`; } return `<g opacity="${Math.min(1,h0*1.6)}">${L}</g>`; }
const EXTRA=`<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#339af0"/><stop offset="1" stop-color="#1864ab"/></linearGradient><radialGradient id="land1" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b2f2bb"/><stop offset=".5" stop-color="#51cf66"/><stop offset="1" stop-color="#2b8a3e"/></radialGradient><radialGradient id="land2" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff3bf"/><stop offset=".5" stop-color="#ffd8a8"/><stop offset="1" stop-color="#e8a35a"/></radialGradient><radialGradient id="petal" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#ffd8a8"/><stop offset=".5" stop-color="#ff922b"/><stop offset="1" stop-color="#e8590c"/></radialGradient><radialGradient id="ctr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#a6590f"/></radialGradient><linearGradient id="bbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69db7c"/><stop offset=".6" stop-color="#2f9e44"/><stop offset="1" stop-color="#1b5e20"/></linearGradient><linearGradient id="wing" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9ecef"/><stop offset="1" stop-color="#adb5bd" stop-opacity=".6"/></linearGradient><radialGradient id="heartg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffa8a8"/><stop offset=".5" stop-color="#fa5252"/><stop offset="1" stop-color="#a51111"/></radialGradient><filter id="wob"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>`;

function smap(t,t1){ let g=`<rect x="-300" y="-300" width="1680" height="2520" fill="url(#sea)"/>`;
  for(let i=0;i<12;i++) g+=`<path d="M${(i*157+t*40)%1280-150} ${520+i*120} q30 -18 60 0 t60 0" fill="none" stroke="#d0ebff" stroke-width="7" opacity=".8"/>`;
  g+=`<g transform="translate(0 230)">`;
  const land=(d,fill)=>`<path d="${d}" fill="#000" opacity=".18" transform="translate(10 16)"/><path d="${d}" fill="${fill}" stroke="${OL}" stroke-width="9"/>`;
  g+=land("M90 600 Q260 500 430 590 Q480 760 390 900 Q310 1060 350 1250 Q270 1320 225 1190 Q160 1010 80 900 Q50 760 90 600Z","url(#land1)");
  g+=land("M640 540 Q820 470 990 590 Q1030 760 940 860 Q990 1030 900 1220 Q820 1280 775 1130 Q690 980 715 860 Q610 760 640 540Z","url(#land2)");
  g+=`<g opacity=".9">${tr(250,800,.35,0,SA.treeFar)}${tr(330,1000,.3,0,SA.treeFar)}<path d="M760 760 L820 690 L880 760Z" fill="#a6590f" stroke="${OL}" stroke-width="5"/><path d="M850 900 L905 835 L960 900Z" fill="#a6590f" stroke="${OL}" stroke-width="5"/></g>`;
  const k=eio6(clamp((t-.3)/(t1-.6))), P=a=>[lerp(880,290,a), lerp(700,1080,a)-Math.sin(a*Math.PI)*120];
  let d=""; for(let a=0;a<=k;a+=.02){ const [x,y]=P(a); d+=(d?"L":"M")+x.toFixed(0)+" "+y.toFixed(0); }
  g+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="22 18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${OL}" stroke-width="4" stroke-dasharray="22 18" opacity=".5"/>`;
  g+=tr(290,1080,1+.15*Math.sin(t*7),0,`<path d="M0 0 C-30 -40 -30 -80 0 -80 C30 -80 30 -40 0 0Z" fill="url(#heartg)" stroke="${OL}" stroke-width="6"/><circle cy="-52" r="12" fill="#fff"/>`);
  g+=tr(880,700,1,0,`<circle r="16" fill="${OL}"/><circle r="7" fill="#fff"/>`);
  const [px,py]=P(k), [qx,qy]=P(Math.min(1,k+.02)), ang=Math.atan2(qy-py,qx-px)*57;
  const pl=`<path d="M-90 0 L90 -14 L-50 40Z" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M-50 40 L-14 6 L90 -14" fill="#dee2e6" stroke="${OL}" stroke-width="7"/>`;
  g+=`<ellipse cx="${px}" cy="${py+120}" rx="70" ry="14" fill="#000" opacity=".2" filter="url(#blur)"/>`+tr(px,py,1,ang,pl)+sg({x:px,y:py-10,s:.42,t,who:"narrator",talk:true,flip:true,arms:[[-80,-340,-130,-470],[80,-340,130,-470]]})+`</g>`;
  return g; }
window.render=function(t){
  const s1=S(1)-.1, s2=S(2)-.1, end=T.dur, h0=t<.75?1-clamp(t/.75):0;
  let w="", top="", z=1, cx=540, cy=1000;
  if(t<s1){ z=1.04+.06*(t/s1)+.3*h0*h0; w=smap(t,s1);
    top=big(540,300,"OFF TO SEE THE",96,"#fff",1+.1*(1-eio6(clamp(t/.2))))+big(540,430,"TINIEST ENGINE",112,"#ffd43b"); }
  else if(t<s2){ const lt=t-s1, tw_=WF(1,"twelve"); z=1.1+.06*lt/(s2-s1); cy=1050;
    w=SA.sky+sun(t)+clouds(t)+SA.hills+SA.ground+flower(320,980,1,t)+bird(690,880,1.25,t)+sg({x:880,y:1690,s:.8,t,who:"narrator",talk:true,flip:true,arms:[[-80,-340,-160,-450],[80,-330,120,-250]]});
    top=big(540,330,"1,200+",150,"#ffd43b",vis(t,tw_))+big(540,450,"BEATS A MINUTE",84,"#fff",vis(t,tw_+.1))+flash(t,tw_); }
  else { const lt=t-s2, tw=WF(2,"twenty"); z=1.12+.05*lt;
    w=meadow(t,{path:false})+sheart(720,1180,1.5,t)+sg({x:300,y:1680,s:1.05,t,who:"sceptic",face:"shock",squash:Math.abs(Math.sin(t*12))*.06,arms:[[-90,-360,-140,-500],[90,-360,140,-500]]});
    top=flash(t,tw)+big(540,360,"20 BEATS",130,"#fff",vis(t,tw))+big(540,490,"EVERY SECOND!",96,"#ff8787",vis(t,tw+.1)); }
  const r=h0?5*h0*Math.sin(t*46):0;
  let g=`<defs>${SA.defs}${EXTRA}${doodleDefs(t)}${filters6()}${defs7()}</defs><g transform="translate(540 ${cy}) rotate(${r}) scale(${z}) translate(${-cx} ${-cy})"><g filter="url(#wob)">${w}</g></g>`;
  g+=burst(h0)+top+pill(t)+caps5(t,1720)+progress5(t);
  document.getElementById("s").innerHTML=g;
};
