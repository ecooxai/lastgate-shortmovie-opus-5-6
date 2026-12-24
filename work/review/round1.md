# Round 1 review: The Last Gate (the_last_gate_1080p_gpu.mp4, 185.4 s)

**Total: 64 / 100.** The earlier self-scores of 80-87 are generous. The wides, the robots and the light are near studio level. The human face, body contact and debris pull the film back to game-cinematic level.

How I checked: a contact sheet for all 91 shots, closer frame runs for about 20 shots, and 9 full-size frames. I did not watch it in real-time playback, so pacing notes are inferred from frames. Sound was measured only; I cannot hear it.
Times: "film" = story time in shotlist.tsv, "video" = position in the mp4.

## 1. Scores

| Row | Score | Reason |
|---|---|---|
| Story | 7 | Clear arc and a good ending. Some payoffs are missing: the first machine never falls, the alpha crash is empty, the kneel is hidden. |
| Action & choreography | 6 | 43_slide, 44_back and 57_bridge are strong. The bridge duel has planted feet, fixed distance and blades with no effect on bodies. |
| Human character | 4 | Doll-like face, one calm expression for every event, mannequin civilians. Weakest row by far. |
| Robot | 8 | Excellent design, scale and surface detail. Cut faces are flat discs. |
| Environment | 7 | Wet streets, bridge and machine hall are superb. Rubble is one generic rock; far buildings are plain. |
| Lighting & materials | 7 | Beautiful backlight and reflections. Skin is waxy; some armour and cape areas blow out. |
| Camera & editing | 7 | Strong compositions. Some dead time, repeated white openings, subject often tiny or lost. |
| Effects | 6 | Beams, sparks and glow are good. Solid light sticks, metal turning to rock, very little splash or dust. |
| Sound (measured only) | 6 | -15.7 LUFS, LRA 10.4 LU, true peak -0.4 dBFS (too hot). Only the ending gets really quiet. |
| Technical finish | 6 | Few hard faults, but cape popping, intersections, ragged blurred edges and visible light panels. |

## 2. Fixes, ranked by viewer improvement

"Verified" = seen in enlarged runs or full-size frames. "Sheet" = seen on the contact sheet only. Causes in the code are never verified; where I suggest one it is marked as a guess.

**1. Soldier's face in close-up. Severity 5, confidence high, verified.**
Shots 13_dawn (film 27.3-28.5, video 32.7-33.9), 20_look (30-31.05), 47b_face (111.15-112.35), 69_alive (172.8-176.4).
- Seen, 13_dawn at video 33.3: long wedge jaw, chin pushed over the collar, smooth wax skin, soft brown smudges for dirt, eyes nearly shut, slight smile, hair like a fur cap with side hairs lying across the ear.
- Seen, 69_alive at video 180.0: flat cheeks, blood as one thin drawn line, half smile.
- Want: shorter, narrower jaw and chin; cheekbone, eye-socket and nasolabial form; pores and uneven roughness; sharper-edged dirt and sweat; smeared blood; a clean hairline round the ear. If the model cannot be fixed, use 3/4 back light, tighter eye framing or shadow over the jaw.

**2. No emotion on the face. Severity 5, confidence high, verified.**
Shots 05c_face (9.85-10.35), 39_lock (82.8-83.85), 5a_hold (145.8-150), 62_burn (153-156), 69_alive (172.8-176.4).
- Seen: the same neutral mouth and brow under a beam, in a blade lock, while burning and on waking. In 62_burn (video 161.0) the eyes are closed as if asleep.
- Want: brows down and together, lids tight, teeth clenched or mouth open, head shaking by small amounts. In 69_alive: a gasp, a blink, eyes finding focus, then relief.

**3. First machine never falls. Severity 5, confidence high, verified.**
Shot 12b_fall (25.75-27.3, video 31.15-32.7).
- Seen: after the chest explosion clears, the machine stands upright, headless, and holds that pose to the cut. Only loose pieces fly.
- Want: knees buckle by about 26.2, the body topples toward camera or into a building and hits the ground before the cut, with dust, water and shake. Take time from the white opening.

**4. Alpha crash has no payoff. Severity 5, confidence high, verified.**
Shot 29_spear (53.2-56.5, video 58.6-61.9).
- Seen: the flyer passes behind the deck and its wing sinks at about 55.7. From about 55.8 to the cut (~0.7 s) there is an empty bridge, calm water and a tiny patch of white dots.
- Want: a splash column taller than the deck, a shock ring on the water, pieces of deck and wing thrown up, spray toward camera, shake. Keep the impact point clear of the pier.

**5. Light from the Titan's seams looks like solid sticks. Severity 5, confidence high, verified.**
Shot 61_seams (151.4-153, video 156.8-158.4).
- Seen: about 12 pale tubes with constant width, blunt round ends and cross striping, stuck into the chest. The Titan does not react.
- Want: glowing cracks spreading over the armour first, then soft cones that start thin, widen, fade to nothing and flicker; dust in the light; the Titan jerking and arching back.

**6. Metal breaks into rocks. Severity 4, confidence high, verified in 29 and 54, sheet for the others.**
Shots 08b_crash (16.33-17.6), 29_spear (wing, about 55), 38_lash (77.55-80.7), 49_gone (116.4-117.6), 54_slap (130.0-130.8), 64_sparks (159-162).
- Seen: a bus, a bridge deck, a steel wall, a flyer's wing and the Titan all give the same rounded brown boulders. In 54_slap a riveted steel wall sheds stone. In 64_sparks a few real limbs fly among dozens of boulders.
- Want: a second debris family for metal: bent thin plates, beams, pipes, cables, panels with paint and glowing edges. Keep stone for concrete only. One shared asset set fixes six shots.

**7. Titan's kneel cannot be read. Severity 4, confidence high, verified.**
Shot 63_kneel (156-159, video 161.4-164.4).
- Seen: from about 157.4 the Titan simply sinks behind low buildings. Knees and legs are hidden, one tower covers its left side, and there is no splash, dust or crushed building.
- Want: camera to the side or lower with the legs clear; one knee hits, a pause, then the second; a water wall and falling facades at each hit.

**8. Bridge duel has no weight. Severity 4, confidence high, verified in 33, sheet for 36.**
Shots 33_blows (63.6-66.75), 36_cable (70.35-72.2), 36_high (72.2-74.4).
- Seen, 33_blows at 64.2-64.95: both feet stay planted, distance never changes, hips do not turn. The rival's second blade rests on the soldier's chest and neck at about 64.65-64.8 with no reaction.
- Seen, 36_high: blades cross in the first sampled frame, but later sparks burst at the soldier's feet and back with no blades touching.
- Want: each blow moves someone. Step in, hip turn, contact, recoil step, blade bounce. Sparks only at the blade crossing. One stumble and one near miss per shot.

**9. Kick does not read. Severity 4, confidence high, verified.**
Shot 34_kick (66.75-68.55, video 72.15-73.95).
- Seen: the two bodies stand overlapped for about 0.4 s with the blue blade lying across the rival's chest. One smeared frame follows at about 67.2, then the soldier is already flying. No leg, no contact.
- Want: separate the silhouettes, show the knee lift, hold 2-3 clear frames of foot on chest, bend the soldier's body round the hit, then launch.

**10. Soldier hidden in the fist. Severity 4, confidence high, verified.**
Shot 45_fist (103.8-106.2, video 109.2-111.6).
- Seen: nobody readable in the fist until about 104.4. Then the hand is open and the soldier is a few pale pixels stuck to the outside of the hand, not held by the fingers. After the burst at about 105.6 the soldier is gone from view.
- Want: camera 2-3 times closer to the fist, head and one arm out between the fingers, fingers squeezing, light leaking through gaps, then fingers blown off and the soldier dropping out in view.

**11. Rival's blade passes through the soldier. Severity 4, confidence high, verified.**
Shot 3a_shards (83.85-84.98, video 89.25-90.38).
- Seen: from the first frame the orange blade enters at the soldier's hip and comes out behind the thigh, for the whole run I enlarged (about 0.3 s). It reads as a fatal wound. The blue blade is already in pieces, so who broke it is unclear.
- Want: rival's blade beside or above the body. Add 4-6 frames of the whole blue blade cracking under the push before it bursts.

**12. No hand in "hand". Severity 4, confidence high, verified.**
Shot 68_hand (170.4-172.8, video 175.8-178.2).
- Seen: a hilt alone in dark rubble. A dark glove appears on it suddenly between about 172.0 and 172.2, with no arm and no movement in. The rock is soft with worm-like dents.
- Want: a dusty, still glove in the first frame, fingers half open near the hilt; the blade rebuilds; a finger twitches; the hand closes at the end. Camera closer and a brighter rim on the glove.

**13. Cape pops and changes shape. Severity 4, confidence high, verified in 27b, 26_line and 34; sheet for 06b, 08b and 58.**
Shots 27b_leap (47.45-48.15), 26_line (45.6-46.2), 34_kick (67.2-67.4), 06b_cleaver, 08b_crash (~17.2), 58_star.
- Seen, 27b_leap: a flat horizontal spike that vanishes, comes back, then flips to the other side, all inside a 0.7 s shot. In 26_line it turns from red to purple.
- Want: continuous cloth with drag and a speed limit, simulated from before the shot starts, no straight-line pose, constant red.

**14. Flat glowing discs for cut metal. Severity 3, confidence high, verified.**
Shots 07b_sever (15.2-15.6), 43b_fall (97.35-99).
- Seen, 07b: the cut is a clean cream circle like a lamp, beside a pale translucent polygon. In 43b two flat yellow ellipses hang at the ankle and on the road through the shot.
- Want: a ragged ring with a dark hollow core, cables and pipes, glow only at the rim cooling from yellow to red, drips. Remove the polygon.

**15. Civilians look like mannequins. Severity 4, confidence high, verified in 6a_light, sheet for the others.**
Shots 6a_light (176.4-180), 02_stakes (3-4.7), 13b_gate (28.5-30), 67_drift (168-170.4), 42_fallback (93-95.4).
- Seen, 6a_light at video 182.0: the front pair have smooth clay bodies, shapeless arms, a smooth pink ball for one head (maybe a knit hat, but it reads as a bald ball) and black blotchy shading on the clothes. They are the largest people in the last image of the film.
- Want: fix the two front people first (hair or hat, collar, folds, bag, hands), or move them into shadow or out of frame. Then vary height, coat and pose in the crowd.

**16. Slap: pose snap and unreadable soldier. Severity 4, confidence high, verified.**
Shot 54_slap (128.4-130.8, video 133.8-136.2).
- Seen: running upright at about 129.5, then flat with arms spread by 129.6. The soldier slides along the pipe in that star pose and is a tiny, hard-to-find shape beside the debris after about 130.0.
- Want: a 6-8 frame dive with a look back, push off, tuck and grab of a pipe. Keep a rim light and clear space around the soldier.

**17. Soldier passes the closed door. Severity 4, confidence high on what is seen, verified.**
Shot 53_doors (126-128.4, video 131.4-133.8).
- Seen: one frozen flying pose. As the doors meet at about 128.0 the soldier is over the left leaf, not in the gap, so it looks like going through steel. The head has no helmet shape.
- Want: centre the soldier in the gap, turn sideways as it narrows, cape tip caught by the teeth, doors shut behind with 3-5 frames to spare.

**18. Empty end of the swing. Severity 3, confidence high, verified.**
Shot 55_swing (130.8-133.2, video 136.2-138.6).
- Seen: the soldier slides behind the right door frame at about 132.8. The last 0.3-0.4 s is an empty flat yellow hole with a pale half disc on its edge. In the first ~0.4 s the cape covers the head.
- Want: swing through the middle of the opening as a clear silhouette and cut as they enter. Put depth in the hole (hall shapes, haze) and remove the disc.

**19. Hanging and leaping bodies are rigid. Severity 4, confidence high, verified in 26_line, sheet for the others.**
Shots 26a_fall (43.2-44.3), 26_line (44.3-46.4), 28_alpha (50-51.4), 37_leap (74.4-77.55).
- Seen: one held pose moved through space. In 37_leap both fighters hang almost frozen for about 2 s. In 26_line the soldier is a small dark shape that merges with the flyer in about 0.2 s.
- Want: legs trailing the swing, body stretch on the line, arms fighting for balance, tumble, wind shake. Trim 37_leap by about 0.7 s.

**20. Helmet appears and disappears. Severity 3, confidence high, sheet plus full-size frames.**
Shots 13_dawn and 20_look (no helmet), 22_run onward (helmet), 69_alive (none).
- Want: 10-15 frames in 20_look or 21_eye with the helmet closing or being pulled on. The cheap option is to keep the helmet on in 20_look, which also hides the weak face.

**21. Light panels look like artefacts. Severity 3, confidence high, verified.**
Shots 5a_hold (149.4) and 05c_face (9.85-10.35).
- Seen: sharp bright diamonds on every pillar in 5a_hold; lightning in 05c made of thick straight bars with square corners; face brightness jumping, with one dark red frame at about 9.93.
- Want: softer, broken highlights; thin branching arcs with varied width; flicker limited to about a third of face brightness.

**22. Forearm guard clips and blows out. Severity 3, confidence high, verified.**
Shots 5a_hold (149.4) and 62_burn (155.6).
- Seen: the ribbed sleeve comes out through a hole in a flat white guard, and the guard has no detail in the highlight. It fills a third of the frame at the climax.
- Want: guard wrapped round the arm with thickness and a cuff, exposure down about one stop, scorch marks and glowing edges for the "burn" idea.

**23. Repeated white openings and slow holds. Severity 3, confidence medium, sheet (61 and 63 verified).**
Shots 12b, 61, 63 (white openings); 00_open (200-203), 47_stop (109.2-111.15), 65_ash (162-165).
- Seen: 61 and 63 both open on full white, two shots apart. 47_stop changes only at the end, when the heads bow. 65_ash is almost still for 3 s.
- Want: keep white only on 61. Trim 47_stop to about 1.3 s or let the heads drop in a wave. Add people moving and ash drifting in 65. Add wind and small motion in 00_open.

**24. Small prop and contact faults in good shots. Severity 2, confidence high, 66 and 48 verified, 4a and 51 sheet.**
- 66_child (165-168): the shard floats above the hand and the coat looks like clay. Rest it on the fingers and light the face with it.
- 48_titan (112.35-115.8): a pure white puddle blob beside the soldier competes with the Titan. Darken or move it. The cape flashes white in some frames.
- 4a_one (117.6-120): flat brown discs on the road.
- 51_climb (121.3-123.6): hands and feet do not touch the wall.

**25. Sound peak and contrast. Severity 2, confidence high on numbers, low on how it sounds.**
- Measured: true peak -0.4 dBFS. Average level over 5 s blocks stays between -16 and -22 dB until the ending. 31_two and 47_stop barely dip.
- Want: limit to -1 dBTP. Drop 47_stop and the start of 31_two by 8-10 dB so the next hit feels bigger.

### Guesses, not verified
- Cape popping may come from cloth starting cold at each cut or from stepping between key poses.
- Purple cape in 26_line may be blue blade light on red cloth.
- Ragged edges on blurred backgrounds (20_look, 47b_face, 62_burn) look like denoise or depth-of-field filtering at edges.

### Suggested order of work
Face and expression (1, 2), then the four missing payoffs (3, 4, 5, 7), then the metal debris set (6), then contact and staging (8-12, 16-18), then cape (13).

## 3. Best shots: do not damage
1. **48_titan** (112.35-115.8): the reveal, scale and light. Change only the puddle and the cape flash.
2. **04_machine + 05a_beam** (6.3-9): first machine and beam; best robot lighting.
3. **10b_greatblade to 11b_into** (21-25): best build-up and hero action.
4. **43_slide** (95.4-97.35): best action staging.
5. **6a_light** (176.4-180): closing composition, light and title. Change only the people.

Also protect 56_hall, 41_wall, 44_back and 59_nocut.
