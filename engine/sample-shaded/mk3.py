import random, math
random.seed(5)
O='#1b2a3a'
def tree(x,y,sc):
    g=f'<g transform="translate({x} {y}) scale({sc})"><ellipse cx="30" cy="6" rx="150" ry="22" fill="#000" opacity=".2" filter="url(#blur)"/>'
    g+=f'<path d="M-30 0 Q-20 -90 -22 -200 L22 -200 Q24 -90 34 0 Q0 12 -30 0Z" fill="url(#trunk)" stroke="{O}" stroke-width="7"/><path d="M-5 -60 q-6 -40 2 -90" stroke="#5c3d1e" stroke-width="5" fill="none" opacity=".5"/><path d="M-20 -170 L-70 -230 M18 -180 L60 -240" stroke="{O}" stroke-width="16" stroke-linecap="round"/><path d="M-20 -170 L-70 -230 M18 -180 L60 -240" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>'
    cl=[(-110,-250,70),(110,-255,72),(-60,-330,80),(60,-335,82),(0,-400,85),(-130,-320,55),(130,-325,58),(0,-270,75)]
    for cx,cy,r in cl: g+=f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#2f9e44" stroke="{O}" stroke-width="7"/>'
    for cx,cy,r in cl: g+=f'<circle cx="{cx}" cy="{cy}" r="{r-4}" fill="#2f9e44"/><circle cx="{cx-r*.18}" cy="{cy-r*.2}" r="{r*.72}" fill="#51cf66"/><circle cx="{cx-r*.3}" cy="{cy-r*.35}" r="{r*.38}" fill="#8ce99a"/>'
    for i in range(14):
        a=random.random()*6.28; rr=random.random()*160; g+=f'<path d="M{math.cos(a)*rr*.9:.0f} {-320+math.sin(a)*rr*.6:.0f} q8 -8 16 0" stroke="#2b8a3e" stroke-width="4" fill="none"/>'
    return g+'</g>'
def cloud(x,y,sc):
    return f'<g transform="translate({x} {y}) scale({sc})"><path d="M-150 30 Q-170 -30 -100 -35 Q-90 -100 -10 -90 Q40 -140 110 -80 Q180 -80 170 -10 Q190 30 140 35 L-120 35 Q-155 38 -150 30Z" fill="#fff" stroke="{O}" stroke-width="7"/><path d="M-140 25 Q0 0 160 22 L140 33 L-120 33Z" fill="#a5d8ff" opacity=".8"/><path d="M-80 -30 Q-60 -60 -20 -60" stroke="#e7f5ff" stroke-width="8" fill="none"/></g>'
def rock(x,y,s):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-60 0 Q-55 -50 -10 -55 Q40 -60 60 -15 Q65 5 40 6 L-50 6Z" fill="#868e96" stroke="{O}" stroke-width="6"/><path d="M-35 -30 Q-15 -48 10 -45" stroke="#ced4da" stroke-width="8" fill="none"/><path d="M20 -20 Q40 -10 45 2" stroke="#495057" stroke-width="6" fill="none"/></g>'
def daisy(x,y,s=1):
    g=f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0 L0 40" stroke="#2b8a3e" stroke-width="5"/>'
    for k in range(6): a=k*60; g+=f'<ellipse cx="0" cy="-12" rx="7" ry="12" fill="#fff" stroke="{O}" stroke-width="2.5" transform="rotate({a})"/>'
    return g+f'<circle r="7" fill="#fcc419" stroke="{O}" stroke-width="2.5"/></g>'
def tuft(x,y,s=1):
    return f'<g transform="translate({x} {y}) scale({s})" stroke="{O}" stroke-width="3" fill="#40c057"><path d="M-30 0 Q-28 -40 -18 -55 Q-14 -25 -8 0Z"/><path d="M-10 0 Q-4 -60 6 -75 Q8 -35 10 0Z"/><path d="M8 0 Q18 -45 32 -55 Q24 -25 26 0Z"/></g>'
rays="".join(f'<path d="M{860+math.cos(k*math.pi/9)*120:.0f} {600+math.sin(k*math.pi/9)*120:.0f} L{860+math.cos(k*math.pi/9)*(200+40*(k%2)):.0f} {600+math.sin(k*math.pi/9)*(200+40*(k%2)):.0f}" stroke="#fff3bf" stroke-width="{14 if k%2 else 8}" stroke-linecap="round" opacity=".8"/>' for k in range(18))
def guy(x,arms,face,extra=""):
    g=f'<g stroke-linecap="round" stroke-linejoin="round" fill="none"><ellipse cx="{x}" cy="1660" rx="120" ry="20" fill="#000" opacity=".28" filter="url(#blur)" stroke="none"/>'
    path=f"M{x} 1170 L{x} 1440 M{x} 1440 L{x-70} 1650 M{x} 1440 L{x+70} 1650 "+arms
    g+=f'<path d="{path}" stroke="{O}" stroke-width="28"/><path d="{path}" stroke="#f1f3f5" stroke-width="15"/><path d="M{x-3} 1180 L{x-3} 1432 M{x-4} 1448 L{x-70} 1640" stroke="#fff" stroke-width="5"/><path d="M{x+4} 1180 L{x+4} 1432" stroke="#ced4da" stroke-width="4"/>'
    g+=f'<circle cx="{x}" cy="1060" r="112" fill="url(#head)" stroke="{O}" stroke-width="10"/><ellipse cx="{x-40}" cy="1010" rx="28" ry="17" fill="#fff" opacity=".9"/>'
    return g+face+extra+'</g>'
narr_face=f'<path d="M222 1035 Q225 925 330 918 Q435 925 442 1035Z" fill="url(#cap)" stroke="{O}" stroke-width="9"/><path d="M420 1030 Q500 1025 525 1052 Q460 1062 412 1052Z" fill="#e8590c" stroke="{O}" stroke-width="8"/><path d="M262 965 Q300 935 350 932" stroke="#fff3bf" stroke-width="10"/><ellipse cx="300" cy="1075" rx="11" ry="16" fill="{O}"/><ellipse cx="360" cy="1075" rx="11" ry="16" fill="{O}"/><circle cx="304" cy="1069" r="4" fill="#fff"/><circle cx="364" cy="1069" r="4" fill="#fff"/><path d="M292 1112 Q330 1145 370 1112" stroke="{O}" stroke-width="8"/>'
scep_face=f'<path d="M740 955 Q748 915 768 952 M762 952 Q776 910 792 955" stroke="{O}" stroke-width="8"/><circle cx="725" cy="1068" r="32" fill="#e7f5ff" fill-opacity=".6" stroke="{O}" stroke-width="8"/><circle cx="795" cy="1068" r="32" fill="#e7f5ff" fill-opacity=".6" stroke="{O}" stroke-width="8"/><path d="M757 1068 L763 1068" stroke="{O}" stroke-width="7"/><path d="M710 1054 l10 -8 M780 1054 l10 -8" stroke="#fff" stroke-width="5"/><circle cx="728" cy="1072" r="10" fill="{O}"/><circle cx="798" cy="1072" r="10" fill="{O}"/><path d="M695 1026 L748 1040 M772 1040 L825 1024" stroke="{O}" stroke-width="8"/><path d="M732 1125 Q760 1112 792 1128" stroke="{O}" stroke-width="8"/>'
svg=f'''<!DOCTYPE html><html><head><style>@font-face{{font-family:Marker;src:url(../fonts/PermanentMarker-Regular.ttf)}}</style></head><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
<filter id="blur"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="ink"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
<filter id="ds"><feDropShadow dx="0" dy="8" stdDeviation="4" flood-color="#0b2545" flood-opacity=".5"/></filter>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1971c2"/><stop offset=".45" stop-color="#4dabf7"/><stop offset=".7" stop-color="#a5d8ff"/></linearGradient>
<radialGradient id="sunglow"><stop offset="0" stop-color="#fff9db"/><stop offset=".4" stop-color="#ffe066" stop-opacity=".9"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
<radialGradient id="sun" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3bf"/><stop offset=".5" stop-color="#fcc419"/><stop offset="1" stop-color="#f08c00"/></radialGradient>
<linearGradient id="mtn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#1c7ed6"/></linearGradient>
<linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ce99a"/><stop offset="1" stop-color="#51cf66"/></linearGradient>
<linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69db7c"/><stop offset="1" stop-color="#37b24d"/></linearGradient>
<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69db7c"/><stop offset="1" stop-color="#2f9e44"/></linearGradient>
<linearGradient id="path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4d9a6"/><stop offset="1" stop-color="#d9a35b"/></linearGradient>
<linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b07a46"/><stop offset=".4" stop-color="#8a5a2b"/><stop offset="1" stop-color="#5c3d1e"/></linearGradient>
<radialGradient id="head" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f1f3f5"/><stop offset="1" stop-color="#c2c8cf"/></radialGradient>
<linearGradient id="cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc078"/><stop offset="1" stop-color="#f76707"/></linearGradient>
<radialGradient id="ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a5d8ff"/><stop offset=".5" stop-color="#228be6"/><stop offset="1" stop-color="#1864ab"/></radialGradient>
</defs>
<rect width="1080" height="1920" fill="url(#sky)"/>
<circle cx="860" cy="600" r="290" fill="url(#sunglow)"/>{rays}
<g filter="url(#ink)">
<circle cx="860" cy="600" r="100" fill="url(#sun)" stroke="#e8590c" stroke-width="8"/><path d="M810 555 Q835 525 875 525" stroke="#fff" stroke-width="10" fill="none" opacity=".8"/>
{cloud(230,600,1.2)}{cloud(620,760,.8)}{cloud(980,900,.6)}{cloud(-20,260,.6)}{cloud(1000,240,.5)}
<path d="M300 1150 L560 900 L700 1030 L780 960 L1000 1150Z" fill="url(#mtn)" stroke="{O}" stroke-width="6"/><path d="M560 900 L600 1150 L700 1030" fill="#1864ab" opacity=".4"/><path d="M520 940 L560 900 L600 945 L575 935 L560 950 L540 935Z" fill="#fff" stroke="{O}" stroke-width="4"/>
<path d="M0 1110 Q200 1010 420 1100 Q640 1010 860 1090 Q980 1050 1080 1080 L1080 1300 L0 1300Z" fill="url(#h1)" stroke="{O}" stroke-width="6"/>
<path d="M0 1200 Q300 1110 560 1180 Q820 1250 1080 1160 L1080 1320 L0 1320Z" fill="url(#h2)" stroke="{O}" stroke-width="6"/>
<g stroke="{O}" stroke-width="5"><path d="M600 1230 L1080 1190" stroke-width="26" stroke="#8a5a2b"/><path d="M600 1265 L1080 1230" stroke-width="22" stroke="#8a5a2b"/>{"".join(f'<rect x="{x}" y="{1180-(x-600)*.08:.0f}" width="22" height="110" fill="#a9743b"/>' for x in range(610,1080,90))}</g>
{tree(990,1250,.75)}
<rect y="1290" width="1080" height="630" fill="url(#grass)"/>
<path d="M0 1292 Q540 1270 1080 1292" stroke="{O}" stroke-width="7" fill="none"/>
<path d="M480 1292 Q400 1600 200 1920 L900 1920 Q680 1600 590 1292Z" fill="url(#path)" stroke="{O}" stroke-width="7"/>
<path d="M530 1320 Q490 1600 420 1920 L560 1920 Q560 1600 545 1320Z" fill="#fbe6c2" opacity=".6"/>
{tree(110,1560,1.15)}
{rock(140,1520,.9)}{rock(940,1640,.6)}{rock(90,1870,1.3)}{rock(1000,1880,1.1)}
{"".join(tuft(x,y,s) for x,y,s in [(60,1700,1.2),(360,1560,.8),(820,1590,.9),(1020,1520,1),(250,1900,1.4),(700,1890,1.1),(950,1780,1)])}
{"".join(daisy(x,y,s) for x,y,s in [(210,1690,1.2),(860,1560,1.1),(150,1820,1.3),(320,1900,1.1),(780,1830,1),(1000,1720,1.1)])}
</g>
<ellipse cx="560" cy="1700" rx="95" ry="18" fill="#000" opacity=".3" filter="url(#blur)"/>
<ellipse cx="930" cy="1700" rx="110" ry="18" fill="#000" opacity=".3" filter="url(#blur)"/>
<g filter="url(#ink)">
{guy(330,"M330 1240 L235 1330 L200 1220 M330 1240 L440 1290 L520 1240",narr_face)}
{guy(760,"M760 1240 L690 1350 L760 1395 M760 1240 L830 1350 L760 1395",scep_face)}
<circle cx="560" cy="1625" r="78" fill="url(#ball)" stroke="{O}" stroke-width="9"/><ellipse cx="532" cy="1588" rx="20" ry="12" fill="#fff" opacity=".9"/>
<path d="M850 1580 L950 1550 L1030 1585 L930 1617Z" fill="#ffa94d" stroke="{O}" stroke-width="8"/><path d="M850 1580 L930 1617 L930 1705 L850 1668Z" fill="#f76707" stroke="{O}" stroke-width="8"/><path d="M930 1617 L1030 1585 L1030 1672 L930 1705Z" fill="#d9480f" stroke="{O}" stroke-width="8"/>
</g>
<g filter="url(#ds)">
<path d="M190 70 l-40 -20 M200 105 l-50 0 M890 70 l40 -20 M880 105 l50 0" stroke="#fcc419" stroke-width="14" stroke-linecap="round"/>
<rect x="250" y="30" width="580" height="120" rx="60" fill="#1b2a3a" stroke="#fcc419" stroke-width="8"/>
<text x="540" y="115" text-anchor="middle" font-family="Marker" font-size="74" fill="#ffd43b">STICK FACTS</text>
<text x="540" y="300" text-anchor="middle" font-family="Marker" font-size="120" fill="#fff" stroke="#1b2a3a" stroke-width="22" paint-order="stroke" stroke-linejoin="round">SHADED PREVIEW</text>
<path d="M250 365 Q540 340 840 360 L830 430 Q540 450 240 425Z" fill="#fcc419" opacity=".95"/>
<text x="540" y="415" text-anchor="middle" font-family="Marker" font-size="56" fill="#1b2a3a" stroke="#fff" stroke-width="8" paint-order="stroke">LIGHT, SHADOW, DEPTH</text>
</g>
</svg></body></html>'''
open("shaded3.html","w").write(svg)
