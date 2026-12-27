// SAMPLE: real-footage style with the doodle host on top (footage here is a generated stand-in)
const STK=`<filter id="stk" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="6" dy="8" stdDeviation="6" flood-opacity=".35" result="ws"/><feMerge><feMergeNode in="ws"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
function photo(src,t,t0,t1,fx,fy,z0,z1){ const k=clamp((t-t0)/(t1-t0)), z=lerp(z0,z1,k), w=1080*z, h=1920*z; let x=Math.min(0,Math.max(1080-w,540-fx*w)), y=Math.min(0,Math.max(1920-h,960-fy*h)); return `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`; }
function plane(x,y,r){ return g5(x,y,1,r,`<path d="M-70 0 L70 -10 L-40 30 Z" fill="#fff" ${P5}/><path d="M-40 30 L-10 5 L70 -10" fill="none" ${P5}/>`); }
function mapScene(t,t1){ let g=`<rect x="0" y="0" width="1080" height="1920" fill="#74c0fc"/>`;
  for(let i=0;i<9;i++) g+=`<path d="M${(i*157+t*30)%1180-100} ${560+i*150} q30 -18 60 0 t60 0" fill="none" stroke="#d0ebff" stroke-width="6"/>`;
  g+=`<path d="M120 620 Q260 520 420 600 Q470 760 380 900 Q300 1060 340 1240 Q260 1300 220 1180 Q160 1000 90 900 Q60 760 120 620Z" fill="#94d82d" ${P5} stroke-width="8"/>`;
  g+=`<path d="M650 560 Q820 500 980 600 Q1010 760 930 860 Q980 1020 900 1200 Q820 1260 780 1120 Q700 980 720 860 Q620 760 650 560Z" fill="#ffd8a8" ${P5} stroke-width="8"/>`;
  const k=eio6(clamp((t-.3)/(t1-.6))), path=a=>[lerp(860,300,a), 700-Math.sin(a*Math.PI)*120+lerp(0,330,a)];
  let d=""; for(let a=0;a<=k;a+=.02){ const [x,y]=path(a); d+=(d?"L":"M")+x.toFixed(0)+" "+y.toFixed(0); }
  g+=`<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="18 16"/>`;
  g+=`<circle cx="300" cy="1030" r="${18+6*Math.sin(t*8)}" fill="${RED}" ${P5}/><circle cx="860" cy="700" r="14" fill="${INK}"/>`;
  const [px,py]=path(k), [qx,qy]=path(Math.min(1,k+.02));
  g+=`<g filter="url(#stk)">`+plane(px,py,Math.atan2(qy-py,qx-px)*57)+guy6({x:px,y:py-20,s:.7,t,who:"narrator",arms:POSES.up,face:{e:"happy",m:"grin"},flip:true})+`</g>`;
  return g; }
function heart(x,y,s,t){ const p=1+.12*Math.max(0,Math.sin(t*2*Math.PI*3)); return g5(x,y,s*p,0,`<path d="M0 40 C-90 -20 -60 -100 0 -60 C60 -100 90 -20 0 40Z" fill="${RED}" ${P5}/><path d="M-40 -50 q15 -15 30 -5" stroke="#fff" stroke-width="6" fill="none"/>`); }
function card(t,a,x,y){ const k=vis(t,a); return pop5(x,y,k,`<g filter="url(#stk)"><rect x="${x-210}" y="${y-120}" width="420" height="240" rx="18" fill="#fff9db" ${P5}/><rect x="${x-210}" y="${y-120}" width="420" height="62" rx="18" fill="${Y}" ${P5}/><text x="${x}" y="${y-74}" text-anchor="middle" ${MK} font-size="42" fill="${INK}">HUMMINGBIRD</text><text x="${x-185}" y="${y+5}" ${MK} font-size="36" fill="${INK}">HOME: THE AMERICAS</text><text x="${x-185}" y="${y+70}" ${MK} font-size="36" fill="${INK}">SIZE: ~8 CM</text></g>`); }
window.render=function(t){
  const s1=S(1)-.1, s2=S(2)-.1, end=T.dur; let g=`<defs>${doodleDefs(t)}${filters6()}${defs7()}${STK}</defs>`;
  const h0=t<.75?1-clamp(t/.75):0;
  if(t<s1){ g+=`<g transform="translate(540 960) scale(${1+.25*h0*h0}) translate(-540 -960)"><g filter="url(#ink)">${mapScene(t,s1)}</g></g>`; g+=pop5(540,330,1,hook7("OFF TO SEE THE","TINIEST ENGINE",RED)); }
  else if(t<s2){ g+=photo("bg1.png",t,s1,s2,.36,.2,1.35,1.55)+vignette6(.6);
    const tw_=WF(1,"twelve");
    g+=`<g filter="url(#stk)">`+guy6({x:230,y:1650,s:1.35,t,who:"narrator",arms:POSES.pointUp||POSES.point,face:{e:"wide",m:"o",brow:1}})+`</g>`;
    g+=card(t,s1+.15,760,1340)+pop5(540,330,vis(t,tw_),counter7(540,330,"1,200+ BEATS A MINUTE",70,INK,Y))+flash(t,tw_); }
  else { g+=photo("bg2.png",t,s2,end,.8,.17,1.45,1.7)+vignette6(.6);
    const tw=WF(2,"twenty"); g+=`<g filter="url(#stk)">`+heart(820,1250,1.3,t)+guy6({x:250,y:1650,s:1.35,t,who:"sceptic",arms:POSES.up,face:{e:"wide",m:"scream",brow:1},squash:Math.abs(Math.sin(t*12))*.08})+`</g>`;
    g+=slam(t,tw,"20/s")+flash(t,tw)+ov(t,2,"twenty",560,"20 BEATS EVERY SECOND!",84,"#fff"); }
  if(h0){ let L=""; for(let k=0;k<22;k++){ const a=k*2*Math.PI/22+.13, r0=330+40*Math.sin(k*7), r1=r0+150+50*(k%3); L+=`<path d="M${540+Math.cos(a)*r0} ${1000+Math.sin(a)*r0} L${540+Math.cos(a)*r1} ${1000+Math.sin(a)*r1}" stroke="${k%2?INK:Y}" stroke-width="${10+k%3*5}" stroke-linecap="round"/>`; } g+=`<g opacity="${Math.min(1,h0*1.6)}">${L}</g>`; }
  g+=brand5()+caps5(t,1720)+progress5(t);
  document.getElementById("s").innerHTML=g;
};
