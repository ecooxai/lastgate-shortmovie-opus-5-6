# Round 16 review: work/r15.mp4 (compared with work/r14.mp4)

Total: **78 / 100** (round 15: 77). Times are video time in seconds.

Method: all 3002 frames compared with r14 at small size. Changed shots were viewed side by side as stills, with crops of the hero. Sound was measured, not heard. Pacing is inferred; I cannot play the film in real time. Preview softness is not marked down.

## 1. Scores
| Row | R15 | R16 | Why |
|---|---|---|---|
| Story | 8 | 8 (close to 9) | The child now appears at 3.2-5.3, 8.4-10.1 and 35.4-36.2, and pays off at 171.75. Still missing: the child between 36 and 171, and a cost. |
| Action | 8 narrow | 8 | 54 poses are better up to the hit. After it, little changed. |
| Human | 7 | 7 | Hairline is only slightly shorter; hard edge and corner remain. |
| Robot | 8 | 8 | No real change. |
| Environment | 7 | 8 (narrow) | 43 and 50 are now at the level of 41/49. 41 stones still uniform. |
| Lighting | 7 | 7 (close to 8) | 69 rocks fixed. The new edge light looks like a drawn, broken outline and bleaches the cape in 4a. |
| Camera | 8 narrow | 8 narrow | No change. |
| Effects | 8 | 8 | No real change; slide sparks in 43 are weaker. |
| Sound | 8 | 8 (cap) | Identical audio. |
| Technical | 8 | 8 (narrow) | Dotted edge pixels on the soldier are a new risk. |

## 2. Changed shots
- **00 (3.2-5.3): works.** The child is easy to find beside the soldier's path. The coat looks orange here, yellow in 66.
- **02 (8.44-10.06): works very well, best change of the round.** The child stands alone in the open road facing the robot. The crowd that blocked the right side is thinner, and the plain head at 9.9-10.1 is gone. The child stands still and nobody reacts.
- **13b (35.4-36.2): works partly.** The child is there with a reflection, but small, dark and near the soldier only in depth. The fade starts at once.
- **13 (33.55-34.3): small gain.** The temple edge is a little shorter and less even. The square dark corner beside the eyebrow and the hard line remain.
- **69 (179.56-183.3): rocks fixed.** The rock beside the face stays at 71-74 red level from 180.8 to 182.7; r14 climbed from 86 to 143. The face separates clearly now. **New fault:** thin yellow, dotted lines run along the inner armour joints, worst at 179.6-180.5 and 183.2-183.5. The face also lost some of its warm side light. Hair by the ear is still a hard block.
- **4a (124.4-126.7): edge visible, but worse overall in the first second.** At 124.6-125.0 large parts of the cape go white, and the legs get a white dotted outline. From about 125.3 the small figure separates better than before.
- **53 (133.9-134.9): separates better, wrong look.** A pale dotted line surrounds every arm ring, the helmet and the cape at 134.3-134.9.
- **54 (136.5-137.45): half works.** Arms are bent and natural from 136.5 to about 136.7, before and at the hit. From about 136.9 on, the picture is nearly the same as r14: both arms spread straight, legs long and stiff.
- **43 (102.2-104.1): large gain.** Lit, broken wall, rubble with varied blocks, reflections on the ground. It also matches 43b (104.1-105.7) better. Cost: the slide sparks at 102.7-103.4 are fewer and dimmer, and the warm wall hides them.
- **50 (126.75-128.05): works.** Burnt floors and missing panels break up the grid.
- **48, 49, 4a, 61, 63 towers: work.** The same burnt tower is now consistent over the shots; the gain in 48 is small because of haze.

## 3. Status of the round 15 list
| # | Item | Status |
|---|---|---|
| 1 | 69 light | Rocks fixed; new outline fault |
| 2 | Hair edge 13, 69 | Slightly better, open |
| 3 | Edge light 4a, 53 | Visible, but looks drawn |
| 4 | Sets 43, 50, 41 | 43 and 50 fixed; 41 open |
| 5 | 54 after the hit | Open (fixed only up to the hit) |
| 6 | 53 end cape (134.8-135.1) | Open |
| 7 | 47b background (117.9-119.1) | Open |
| 8 | 25 end (49.1-49.5) | Open |
| 9 | 08b cape (22.6-23) | Open |
| 10 | 02 plain head (9.9-10.1) | Fixed (person no longer there) |
| 11 | 36 foot off cable (80.3-80.5) | Open |
| 12 | 65 to 66 sound (171.15-171.75) | Open |

Items 7, 8, 9 and 11 were not looked at again; those shots show no measurable change.

## 4. New problems
1. Dotted outline on inner armour edges: 69, 53, 4a. It probably reacts to every plate edge instead of only the outer outline (inferred from the picture, code not read).
2. White cape and legs in 4a, 124.6-125.0.
3. Weaker slide sparks in 43, 102.7-103.4.
4. The child has a backpack in 02 and 13b but none visible in 66; coat colour shifts from orange (00) to yellow (66).

## 5. Sound
Byte-identical to r14: -17.0 LUFS, range 9.9, true peak -2.4 dBFS. The 0.9 s repeat in 69 (181.6-182.5) and the 65 to 66 join are unchanged.

## 6. Ranked fixes
1. **Edge light, 69 (179.6-183.5), 53 (134.3-134.9), 4a (124.4-125.3).** Only the outer outline against the background, none on inner plate joints. Soft fall-off over 2-3 pixels at 640x360, about half the strength. Cape: a quarter or none. In 69 bring back a soft warm side light on the cheek.
2. **Hair edge, 13 (33.55-35.1) and 69 (180-183.1).** Remove the square corner by the eyebrow, thin the hair over a wider band, add short sideburn hair in front of the ear.
3. **Child in the middle of the film.** One 1-1.5 s shot between about 100 and 125, for example the yellow coat behind the wall in 42/43 or in the soldier's view before 4a. Best if the soldier takes a hit or loses ground because of it.
4. **54 after the hit (136.85-137.45).** Bend elbows and knees by different amounts, let one arm trail, turn the head.
5. **43 sparks (102.7-103.4) and 41 stones (96.75-99.7).** Restore spark brightness; vary stone size, tilt and colour.
6. 53 end cape (134.8-135.1).
7. 13b (35.4-36.2): child about 1.5 times larger or lit, and 0.3 s more before the fade.
8. 47b background (117.9-119.1).
9. 25 end (49.1-49.5).
10. 08b cape (22.6-23); 36 foot (80.3-80.5); 65 to 66 sound (171.15-171.75).

## 7. For the next point
- **Story 9:** fix 3: the child mid-film, with a cost to the soldier.
- **Action 9:** each exchange changes who is winning; one 6-8 s exchange in a single shot; 54 limbs.
- **Human 8:** fix 2, plus uneven skin and lids, cheeks and brow moving with the smile.
- **Robot 9:** moving cables, pistons and loose plates; building damage; settling after movement.
- **Environment 9:** unique landmarks, traces of daily life, consistent damage. Fix 5 (41) would secure the 8.
- **Lighting 8:** fix 1 alone. The rock part is done.
- **Camera 9:** a second quiet hold before the last assault; shorter 41/43/52/57; readable last frames in 25 and 53.
- **Effects 9:** lit dust with volume, lasting debris, water and ground response on every large hit.
- **Sound:** at the cap of 8; still remove the repeat and smooth the 65 to 66 join.
- **Technical 9:** a clean full 720p 30 fps render, no dotted edges, smooth eyelids in 13 (34.5-34.95).

## 8. Protect
New: child staging in 02; wall, rubble and light in 43; tower damage in 50 and 48-63; dark constant rocks in 69; arm poses in 54 up to the hit.
Carried over: clean cheek and straight blood line in 13/20/69; jaw, smile and hold in 69; winner and loser plus cape in 33; recoil in 36; knee curl and cape whip in 54; dust in 46; detail in 41 and 49; lunge in 57; opening of 55; 45 soldier, stones and eye; dip before the hit at 33.0; dust in 12b; lit road in 4a; 09_eye as is; impact times and sound sync; safe true peak.

## 9. Less certain
- Environment 8 is narrow, because 41 is unchanged. Lighting could be argued as 8 for the rocks alone; I held it because the new fault is on the hero in three shots.
- The dotted lines may be finer at 720p, but the lines on inner joints would remain. Check 69 at 180.0 and 4a at 124.8 in one full-size still before the final render.
- Whether the child in 13b is noticed at normal speed.
