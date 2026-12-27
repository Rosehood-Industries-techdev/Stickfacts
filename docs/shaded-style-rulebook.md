# Stick Facts: Shaded Style Rule Book

This is the house style for Stick Facts Shorts from 27 Dec 2026, approved by the channel owner. It covers how the videos look and sound, and how to make one with the files in this repo. Anyone can use it to make a matching video.

---

## 1. The look in one line
**Bright cartoon world with soft 3D shading, starring two clean stick figures.** Everything is drawn in code (SVG). There are no photos and no AI images.

## 2. Light and shading (applies to everything)
- **One light source, top-left.** Every round thing gets a radial gradient: a light spot top-left and a darker edge bottom-right.
- **Highlights:** a small white oval (85–90% opacity) on the top-left of heads, balls, the sun, hearts and drops.
- **Ground shadows:** a soft, blurred black ellipse (opacity .2–.3) under every standing figure, tree and prop.
- **Outline:** every shape has a dark navy outline `#1b2a3a`, 6–10 px for props and 10–14 px for heads. Use navy, not pure black.
- **Boxes and 3D objects:** three faces, light on top, medium on the left, darkest on the right.
- **Wobble:** the whole world layer sits under a light hand-drawn wobble filter (`#wob`, displacement 3). Text and UI never wobble.

## 3. Colours
| Use | Colours |
|---|---|
| Sky (day) | `#1971c2` at the top, then `#4dabf7`, then `#a5d8ff` near the horizon |
| Grass and hills | `#8ce99a`, `#69db7c`, `#51cf66`, `#37b24d`, `#2f9e44` (lighter = further away) |
| Sun | `#fff3bf`, `#fcc419`, `#f08c00`, with a `#ffe066` glow and spinning rays |
| Narrator cap | `#ffc078` to `#f76707`, brim `#e8590c` |
| Accent / numbers | `#ffd43b` (yellow), `#fa5252` (red), `#ff8787` (soft red) |
| Outline / text stroke | `#1b2a3a` |

## 4. Characters (fixed: never change their design)
- **Body:** stick limbs drawn as tubes, with a 28 px navy outline, a 15 px light-grey core `#f1f3f5` and a thin white highlight on the left side.
- **Head:** a big circle (r ≈ 112 at size 1) with a white-to-grey radial gradient, a navy outline and a white highlight oval.
- **Narrator:** an orange shaded cap with a darker brim, friendly eyes that blink every ~3 s and a mouth that opens while the voice speaks.
- **Sceptic:** round glasses with a light-blue tint and white glints, two hair tufts, angry eyebrows and a flat mouth. When shocked: big eyes, an open red mouth and a jiggling head (squash).
- **Never still:** a breathing bob, blinking, talking mouths and walk cycles. Poses: `idle, point, pointUp, up, hips, wave, shrug, think, face, hold, cross`.
- **Size:** main characters stand on the ground (y ≈ 1690) and fill at least a third of the frame height. Go bigger (s 1.3–1.5) in the first shot.

## 5. Scenes (ready-made backgrounds)
| Scene | Use for |
|---|---|
| `meadow(t)` | default outdoors: sky, sun, clouds, mountain, hills, fence, trees, path, rocks, daisies |
| `room(t)` | indoors, body and health facts: shaded wall, window with sky and curtains, picture, plant, wooden floor |
| `sea(t)` | ocean animals: light rays, seaweed, coral, sand, rising bubbles |
| `space(t)` | space facts: twinkling stars, a ringed planet, Earth |
| `night(t)` | night and city: moon glow, lit skyscrapers |
| `savanna(t)` | Africa and dry lands: dusk sky, golden grass (with `acacia2()` trees) |
| `smap(t,t1)` | **travel opener**: the host on a paper plane flies a dashed route across a shaded map to a pin |

**Things always move:** clouds drift, the sun's rays turn, trees and plants sway, bubbles rise, stars twinkle.

## 6. Text
- **Big text:** the Marker font, white or yellow fill, a thick navy stroke (18% of the font size) drawn behind the fill, and a drop shadow. It fits itself to the width (max 980 px).
- **Hook (frame 0):** two lines at the top, line 1 in white and line 2 in yellow (`#ffd43b`) or red.
- **Payoff text:** at y ≈ 1500, on screen from frame 0 in beat 0 (`sov0`). After that it pops in on the spoken word (`sov(t, line, "word", ...)`).
- **Badge:** a dark navy pill with a yellow outline at the top reading "STICK FACTS".
- **Captions:** handwritten, word by word, at y 1720 (`caps5`). The starred words in the script are highlighted.
- **FOLLOW +:** a red pill, popping in on the spoken word "follow".

## 7. Opening second (the most important part)
Over half of viewers swipe away in the first second, so the opener is automatic:
1. **0.0 s:** an "impact" boom (`autocues.py`), the camera slams in (zoom ×1.3, then settles), a small rotation shake and a burst of white and yellow speed lines.
2. **Frame 0** already shows the payoff: the hook text, the main subject big and the big payoff text.
3. **First half second:** the subject is already *doing* the weird thing (tears streaming, claw firing, plane flying).
4. The voice starts at 0.0–0.3 s, with no silent lead-in.

## 8. Motion and camera
- **One beat per script line.** Each beat is a new shot with a slow push-in (zoom +7%) and a small pop on the cut.
- **Punch zoom** on every starred word in the script.
- **White flash** (0.12 s) on big reveals and numbers.
- Every action is keyed to a spoken word with `WF(line,"word")`, so sound and picture line up.

## 9. Sound
- Voice: "British storyteller" (voice D) with no emotion tags. Put the energy in the wording.
- Music: quiet (music_vol 0.11) and ducked under the voice.
- Sound effects: an impact at 0.0 s, a whoosh on each cut, a pop or ding on starred words and numbers, a sparkle on "follow".

## 10. Rules that never change
- Facts must be true and checked. Medical tips follow standard guidance. Political topics stay neutral.
- No logos, brand names or team liveries. No copying another channel's or show's characters or look.
- 20–35 s per Short (the weird-animal Short is 40–50 s during the length test). End on a question, a share prompt and a spoken follow ask with a reason.

---

## 11. How to make a video with these files

### Files
| File | What it is |
|---|---|
| `engine/_t/shaded.js` | **the shaded kit**: scene assets (`SA`), characters (`sg`, `narr`, `scep`, `shk`), scenes, text (`big`, `sov`, `sov0`, `sfollow`, `snum`), the beat driver (`sbeat`, `srun`) |
| `engine/_t/kit.js`, `engine/_t/hype.js` | shared helpers (`flash`, `starsOf`, `HIT0` opener flag) |
| `engine/lib*.js` | base engine: timing (`T`, `S`, `WF`), captions (`caps5`), easing |
| `engine/tools/mkscene_s.sh` | builds `scene.html` for a shaded video |
| `engine/tools/build.sh` | sound cues, mix, frames, MP4 into `videos/` |
| `engine/tools/voice.py` | makes `voice.wav` + `timing.json` from `script.json` |
| `engine/sample-shaded-video/` | a complete worked example |

### Steps
1. Make a folder `engine/<date>-<slot>-<topic>/` with a `script.json`:
   ```json
   {"mood":"upbeat","seed":4,"music_vol":0.11,"lines":[
     {"say":"Spoken line one.","cap":"Spoken line *one*.","pause":0.12}
   ]}
   ```
   `*word*` marks the words that get a punch zoom and a sound.
2. Voice (from inside the folder): `HF_HUB_DISABLE_XET=1 python3 ../tools/voice.py`. Check that "matched N/M" is close to 100%.
3. Write `body.js`, one `sbeat` per script line:
   ```js
   window.render=function(t){
     const beats=[
       sbeat(0,(t)=>({w: meadow(t)+shk(540,t,{s:1.4}), top: sov0(t,1500,"PAYOFF TEXT",100)})),
       sbeat(1,(t)=>({w: room(t)+narr(300,t,"point"), top: sov(t,1,"word",1500,"POPS ON WORD",100,"#ffd43b")})),
       sbeat(2,(t)=>({w: meadow(t)+narr(320,t,"point")+scep(760,t,"hips"), top: sfollow(t,2)})),
     ];
     srun(t,beats,["HOOK LINE ONE","HOOK LINE TWO"]);
   };
   ```
   `w` is the world (camera, wobble). `top` is screen text (no wobble).
4. Build (from `engine/`): `bash tools/mkscene_s.sh <folder>`, then `bash tools/build.sh <folder>`.
5. Check: render stills with `STILLS=0,1.5,6 node ../render.js stills` inside the folder, then look at frame 0 and one frame per beat. Make sure no text overlaps and the subject is big in frame 0.
6. Queue: add `posts/<folder>.json` (video, title, caption, tags, platforms, time) and push.
