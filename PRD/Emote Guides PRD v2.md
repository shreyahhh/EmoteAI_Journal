# **Emote Guides: Product Requirements Document**

**Version:** 2.0   **Owner:** Shreya   **Status:** Draft for review   **Related:** Emote Stars and Planets PRD v2

## **Contents**

> 1. Overview and purpose  
> 2. Problems and goals  
> 3. Core principles  
> 4. The four guides at a glance  
> 5. Triggers, rules and priority  
> 6. Notifications  
> 7. Guides space in the app  
> 8. Shared art direction  
> 9. Guide profiles: Orra, Amberly, Zephi, Sorin  
> 10. Edge cases  
> 11. Data model  
> 12. Testing plan  
> 13. Acceptance criteria  
> 14. Success metrics  
> 15. Legal and naming notes  
> 16. Open items

## **1\. Overview and purpose**

Emote turns every journal entry into a **star**, the lasting parts of life into **planets**, and the user into the **sun** at the centre of their own galaxy. **Guides** are four original celestial characters who live in that galaxy. They give the app a warm, human voice at the moments that matter, so insights feel like someone noticed you rather than a dashboard reporting on you.

## **2\. Problems and goals**

| Problem | How guides solve it | Goal |
| :---- | :---- | :---- |
| AI summaries feel cold and generic | A consistent character voice makes them personal | Higher read rate of monthly summaries |
| Users drift away after a few weeks | Monthly letters and milestone moments give a reason to return | Better 30 and 90 day retention |
| People stop writing during hard stretches | A gentle guide reaches out without pressure | More users keep writing through heavy weeks |
| Coming back after a break feels like failure | A welcome-back guide removes guilt | More users return after a gap |

## **3\. Core principles**

> * **All four for everyone:** nobody picks one guide; each appears on its own trigger.  
> * **One job each:** no overlap between guides.  
> * **Original characters:** not gods, deities or figures from any religion or mythology, and no religious symbols.  
> * **Not animals:** humanoid beings made of light and cosmos.  
> * **Never diagnose or shame:** patterns are described as information.  
> * **Neutral chat:** the main AI chat stays neutral. Only Amberly offers a short optional conversation, and only on hard days.

## **4\. The four guides at a glance**

| Guide | Gender | Job | Trigger | Palette | Symbol held |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Orra**, the Keeper of Months | Female | Monthly letters | Last day of each month | Silver, pearl, lilac, indigo | Scroll of light |
| **Amberly**, the Lantern Bearer | Female | Hard days | 3 heavy entries in a row | Amber, honey, peach, ember plum | Small lantern |
| **Zephi**, the Trail Runner | Male | Milestones | Streaks, new planet, goal done | Electric teal, gold, white | Relay baton |
| **Sorin**, the Keeper of the Door | Male | Welcome back | First open after 4+ days away | Misty blue, slate, soft rose | Key of light |

## **5\. Triggers, rules and priority**

| Guide | Fires when | Frequency cap | Can be turned off |
| :---- | :---- | :---- | :---- |
| **Orra** | Last day of the month. Needs at least 4 entries that month, otherwise a short note is sent instead of a full letter. | Once a month | Yes |
| **Amberly** | 3 consecutive entries analysed as heavy (low sentiment) | Once every 7 days | Yes |
| **Zephi** | Streak of 7, 14, 30, 60 or 100 days; first or new planet; goal completed | Once a day | Yes |
| **Sorin** | First app open after 4 or more days without an entry | Once per return | Yes |

**Priority if two trigger on the same day:** Amberly, then Sorin, then Zephi, then Orra. The lower one waits until the next day.

## **6\. Notifications**

| Guide | Push notification | In-app opening line |
| :---- | :---- | :---- |
| **Orra** | "Orra has your letter for October." | "Here is how October felt." |
| **Amberly** | "Amberly noticed things have felt heavy. Here if you want." | "I'm here. You don't have to explain anything." |
| **Zephi** | "Zephi has something to celebrate with you." | "Thirty days\! Look at that trail." |
| **Sorin** | "Sorin saved your spot." | "Your stars waited for you. So did I." |

> * Each guide's notifications can be muted separately in Settings.  
> * If "private notifications" is on, all pushes read: "A guide has a message for you."

## **7\. Guides space in the app**

> * **Guides page:** all four portraits, a one-line intro each, and an archive of every letter and message.  
> * **Onboarding:** a short swipeable introduction to all four.  
> * **Message view:** portrait at top, message below, optional action button (for example "Talk for a minute" for Amberly).

## **8\. Shared art direction**

| Aspect | Rule |
| :---- | :---- |
| **Format** | Majestic portrait, head to mid-chest. 1:1 master, also cropped to a circle. Each guide has its own pose, head angle and hand placement; no two guides hold their object the same way. |
| **Style** | Ethereal 2D digital illustration in the style of the reference: cel-shaded with clean fine linework, glitter galaxy texture inside the skin, luminous glowing eyes, strong rim light around the silhouette, soft bloom on every light source, floating light particles, a large glowing symbolic headpiece behind the head, and dramatic flowing hair and fabric that fill the frame. |
| **Mood** | Majestic, regal, otherworldly and calm. Faces are always neutral: closed mouth, no smile, serene steady gaze. Not friendly-cartoon, cute, chibi, photoreal or 3D. |
| **Background** | Deep night sky with soft star dust in the guide's palette. |
| **Distinctness** | Different silhouette, pose, hand placement, clothing, palette, hair, headpiece and held object for each, recognisable even as small circles. The two female guides never share collar or clothing shapes. |
| **Symbolism** | Glow: each guide has one glow colour used for rim light, headpiece bloom and the light of their object; glows are soft and layered, never neon. Every visual feature must link to the guide's job. |

## **9\. Guide profiles**

### **9.1 Orra, the Keeper of Months**

#### **Role**

Reads the whole month and writes one letter: main emotions, a planet that grew, one pattern, one gentle suggestion.

#### **Identity**

> * **Gender:** female  
> * **Feels like:** timeless, around 40  
> * **Figure:** tall, slender, upright, long neck, calm squared shoulders. Her strength is patience. Pose: perfectly frontal and still, head level, shoulders square; her hands are not visible.

#### **Personality and voice**

> * Wise, unhurried, observant, kind, like a thoughtful older sister.  
> * Short measured sentences with specific details. Never lectures.  
> * **Sample:** "You laughed more this month. Work felt lighter after the 12th. Your brightest stars came on days you went outside."

#### **Visual features and symbolism**

| Feature | Description | Symbol |
| :---- | :---- | :---- |
| **Headpiece** | A crisp planetary ring orbiting her head: centred on her crown, tilted about 15 degrees, back arc passing behind her hair, front arc floating just above her brow and never crossing her face. 30 tiny glowing notches along it | One orbit, one month completed |
| **Hair** | Very long, straight silver strands threaded with glowing beads | Days strung together; order and time |
| **Eyes** | Half-closed, glowing pale silver, no pupils | She has read everything and is reflecting |
| **Face** | Long oval, fully neutral and serene, closed lips, no smile, small glowing four-point star on the forehead | Clarity, seeing the pattern |
| **Skin** | Deep indigo with fine silver star dust | A clear night, the whole month at once |
| **Held object** | A scroll of light floating unrolled horizontally across her chest, held by no hands, with faint glowing lines inside | The monthly letter |
| **Clothing** | Tall layered collar of pearl-white panels like pages | Chapters of the month |
| **Palette** | Silver \#C9CED8, pearl \#EEF0F5, lilac \#B9A6D9, indigo \#1F2347 | Calm, reflective |

#### **Expressions**

Neutral only: serene, eyes half-closed, closed mouth. Variants differ by glow intensity, never by facial expression.

#### **Image prompt**

*Majestic ethereal portrait, head to mid-chest, perfectly frontal and symmetrical, 1:1. An original celestial woman named Orra, tall and slender with a long neck and squared shoulders, completely still. Fully neutral, serene face: closed lips, no smile, half-closed glowing pale silver eyes with no pupils, long oval face, a small glowing four-point star on her forehead. Deep indigo skin filled with fine silver glitter star dust, like a clear night sky. Very long, perfectly straight silver hair falling past the frame, threaded with small glowing pearl beads. A crisp luminous planetary ring with tiny glowing notches orbits her head: centred on her crown and tilted about 15 degrees, its back arc passing behind her hair and its front arc floating just above her brow, never crossing her face. A tall layered collar of folded pearl-white panels like pages. Her hands are not visible; a scroll of light floats unrolled horizontally across her chest, glowing softly. Strong silver-lilac rim light around her silhouette, soft bloom on the ring, beads and scroll, tiny floating light particles. Deep night-sky background with lilac nebula haze and sparse stars. Ethereal 2D digital illustration, cel-shaded with clean fine linework, glitter galaxy skin texture, luminous glow effects, majestic and otherworldly mood. Palette: silver, pearl white, lilac, indigo.*

**Negative prompt:** religious symbols, deity, god's crown, saint's halo, animal features, horns, wings, weapons, photorealistic, 3D render, chibi, text, watermark, copied artwork, smile, grin, open mouth, friendly cartoon look, hand on chest, same pose as another guide.

### **9.2 Amberly, the Lantern Bearer**

#### **Role**

Appears only after several heavy days. Offers comfort, not advice, plus an optional short conversation. Always shows support links.

#### **Identity**

> * **Gender:** female  
> * **Feels like:** young adult, around 25  
> * **Figure:** soft and rounded, graceful and dignified, sloping shoulders. Her strength is warmth and staying close. Pose: three-quarter view turned to her right, head slightly bowed, eyes lowered toward the lantern; one arm raised holding the lantern beside her face, the other arm hidden in her robe.

#### **Personality and voice**

> * Gentle, patient, quiet, steady. Never pushes, never fixes, never says "cheer up".  
> * Very short sentences with lots of space. Asks before offering anything.  
> * **Sample:** "I'm here. You don't have to explain anything. Would you like to talk for a minute, or just sit with this?"  
> * **Rules:** never diagnoses or minimises, always shows crisis links, suggests reaching out to someone trusted.

#### **Visual features and symbolism**

| Feature | Description | Symbol |
| :---- | :---- | :---- |
| **Held object** | Small round lantern held up by its ring in one raised hand, level with her cheek, lighting one side of her face | A small light carried into the dark |
| **Hair** | Thick, soft, cloud-like curls in honey and peach wrapping her shoulders | Comfort, being held |
| **Headpiece** | Low soft glow shaped like a sun rising over a horizon | The hard day will pass |
| **Eyes** | Lowered toward the lantern, warm glowing amber, gentle pupils, calm | She looks at you, not past you |
| **Face** | Round, soft, fully neutral with closed lips and no smile, freckles of glowing dots | Tiny stars even on dark days |
| **Skin** | Deep warm brown-violet with faint ember sparkle | Embers that keep warmth |
| **Clothing** | Flowing off-shoulder robe of layered amber and peach silk, with a sheer veil draped over the back of her hair; no collar and no ruff | Shelter |
| **Palette** | Amber \#F0A35E, honey \#E8C07A, peach \#F2B8A0, ember plum \#3A2236 | Warm, safe |

#### **Expressions**

Neutral only: calm, eyes lowered, closed mouth. Variants differ by lantern brightness.

#### **Image prompt**

*Majestic ethereal portrait, head to mid-chest, three-quarter view turned to her right, 1:1. An original celestial young woman named Amberly, soft rounded graceful figure with sloping shoulders. Fully neutral, calm face: closed lips, no smile, head slightly bowed, warm glowing amber eyes lowered toward a lantern, round soft face with freckles of tiny glowing dots. Deep warm brown-violet skin with glitter ember sparkle. Thick cloud-like curly hair in honey and peach, glowing at the edges, with a sheer amber veil draped over the back of it. One arm raised, holding a small round glowing lantern by its ring level with her cheek, its warm light illuminating one side of her face; the other arm hidden in her robe. A flowing off-shoulder robe of layered amber and peach silk, no collar and no ruff. Behind her head, a low glowing arc like a sun rising over a horizon line, with thin rays. Warm amber rim light around her silhouette, strong bloom from the lantern, drifting ember particles. Deep night-sky background with warm amber and peach nebula haze. Ethereal 2D digital illustration, cel-shaded with clean fine linework, glitter galaxy skin texture, luminous glow effects, majestic and tender mood. Palette: amber, honey, peach, ember plum.*

**Negative prompt:** religious symbols, deity, saint, candle shrine, animal features, wings, weapons, crying face, photorealistic, 3D render, chibi, text, watermark, copied artwork, smile, grin, open mouth, friendly cartoon look, hand on chest, same pose as another guide.

### **9.3 Zephi, the Trail Runner**

#### **Role**

Celebrates progress: streak milestones, new planets and completed goals. Makes effort feel seen.

#### **Identity**

> * **Gender:** male  
> * **Feels like:** youthful, around 22  
> * **Figure:** athletic and lean, broad open shoulders, chin raised. Strong and proud, like a young king, not a warrior. Pose: standing tall and still, body facing forward, head turned slightly to his left with chin raised, gaze resting just past the viewer. Framed head to upper chest, the same tight crop as the other guides. One hand at the bottom edge of the frame grips the baton, which rises diagonally beside his shoulder like a sceptre.

#### **Personality and voice**

> * Bright, playful, proud of you, a little dramatic in a fun way. Celebrates effort, never compares.  
> * Short punchy sentences, exclamation marks used sparingly.  
> * **Sample:** "Thirty days\! Look at that trail. Your work planet has never looked calmer."  
> * **Rules:** never says "don't break it" or adds pressure.

#### **Visual features and symbolism**

| Feature | Description | Symbol |
| :---- | :---- | :---- |
| **Hair** | Swept back, streaming like a comet tail, teal fading to white | Forward motion, a trail of light |
| **Headpiece** | A slim gold circlet seated firmly on his head, resting level across his brow and following the curve of his skull, with three small glowing star points at the front (the centre one tallest), swept slightly back with his hair. No spikes all around, no rays or aura behind his head | Every milestone earned; he crowns your progress |
| **Held object** | Glowing relay baton gripped low at the bottom edge of the frame, rising diagonally beside his shoulder so its ringed glowing top is clearly visible, like a sceptre | Relay baton; each ring a milestone passed to your future self. Not a weapon. |
| **Eyes** | Glowing gold, steady, gaze resting just past the viewer | Focus on what comes next |
| **Face** | Angular jaw, high cheekbones, neutral composed expression with closed lips, clean skin with no face markings | Calm, steady confidence |
| **Skin** | Deep teal-black with glitter star dust and fine streaks of light | Energy held in stillness |
| **Clothing** | Bare galaxy-skin shoulders with one gold-trimmed teal honour sash from shoulder to opposite hip, a row of small glowing gold stars stitched along it; no collar, no shirt | An honour sash; each gold star is a milestone earned |
| **Palette** | Teal \#3FD1C6, gold \#F3C14B, white \#F7F7F2, deep teal \#0E2A2E | Energetic, bright |

#### **Expressions**

Neutral only: focused, closed mouth. Celebration is shown through a brighter crown and glowing hair, never a grin.

#### **Image prompt**

*Majestic ethereal close-up portrait, tightly framed from the top of the head to the upper chest, head and shoulders filling the frame, 1:1. An original celestial young man named Zephi, still and composed, body facing forward, head turned slightly to his left with chin raised, gaze resting just past the viewer. Athletic and lean with broad squared shoulders and a proud, regal bearing. Fully neutral, composed face: closed lips, no smile, glowing gold eyes, angular jaw, high cheekbones, clean skin with no markings on the face. Deep teal-black skin with glitter star dust and fine streaks of light. Long swept-back hair flowing upward and behind him like a comet tail, electric teal fading to white, glowing at the tips. A slim gold circlet seated firmly on his head, resting level across his brow and following the curve of his skull, with three small glowing star points at the front (the centre one tallest), swept slightly back with his hair. No spikes all around, no rays, aura or star burst behind his head; only the dark nebula sky. Bare galaxy-skin shoulders with one gold-trimmed teal honour sash from shoulder to opposite hip, a row of small glowing gold stars stitched along it; no collar. One hand at the bottom edge of the frame grips a glowing relay baton that rises diagonally beside his shoulder, its stacked gold rings and glowing tip clearly visible. Teal and gold rim light, soft bloom on the circlet stars, sash stars, baton tip and hair ends, gently rising light particles. Deep night-sky background with teal and gold nebula haze. Ethereal 2D digital illustration, cel-shaded with clean fine linework, glitter galaxy skin texture, luminous glow effects, majestic and regal mood. Palette: electric teal, gold, white, deep teal.*

**Negative prompt:** religious symbols, deity, sun god, animal features, fox, running pose, motion blur, dots or markings on the face, Statue of Liberty, spiked or radiating crown, rays or star burst behind the head, high collar, zoomed out, full torso or waist visible, wings, horns, sword, spear, any weapon, armour, photorealistic, 3D render, chibi, text, watermark, copied artwork, smile, grin, open mouth, friendly cartoon look, hand on chest, same pose as another guide.

### **9.4 Sorin, the Keeper of the Door**

#### **Role**

Greets users who return after time away. Makes coming back easy and guilt-free, and reminds them nothing was lost.

#### **Identity**

> * **Gender:** male  
> * **Feels like:** mature, around 45  
> * **Figure:** tall, broad and commanding, wide shoulders, strong neck, upright regal posture. Strong like a harbour wall: steady and protective. Pose: slight three-quarter turn to his right, chin level, one arm relaxed at his side, hand wrapped naturally around the shaft of a tall key held upright like a walking staff, the other hand hidden in his mantle.

#### **Personality and voice**

> * Steady, warm, unbothered, quietly protective. The friend who never asks where you've been.  
> * Slow, low, reassuring sentences.  
> * **Sample:** "Your stars waited for you. So did I. Whenever you're ready."  
> * **Rules:** never mentions how many days were missed, never says "finally".

#### **Visual features and symbolism**

| Feature | Description | Symbol |
| :---- | :---- | :---- |
| **Headpiece** | A tall, grand archway of blue light framing him, carved with faint constellations and crowned by a glowing star keystone | The way back in is always open |
| **Held object** | A tall staff-length key of light held upright at his side like a walking staff, his hand wrapped naturally around the shaft just below the bow, the glowing bow rising beside his shoulder | You always hold the key to your galaxy |
| **Hair** | Shoulder-length, thick, wavy, dissolving into mist | Time passing softly |
| **Beard** | Short and neat, edged with tiny stars | Maturity and calm |
| **Eyes** | Glowing pale blue, steady and calm | Recognition: "I know you" |
| **Face** | Broad, strong brow, square jaw, fully neutral with closed lips, calm steady gaze | Steadiness |
| **Skin** | Deep slate blue with misty cloud-star texture | The quiet sky before dawn |
| **Clothing** | Regal floor-length slate mantle with structured high shoulders, star embroidery along the edges and a soft rose lining at the collar | Shelter and a warm welcome |
| **Palette** | Misty blue \#8FB3D9, slate \#4A5A73, rose \#D9909A, night slate \#151C2A | Calm, welcoming |

#### **Expressions**

Neutral only: steady, composed, closed mouth. Variants differ by archway glow.

#### **Image prompt**

*Majestic ethereal portrait, head to mid-chest, slight three-quarter turn to his right, chin level, 1:1. An original celestial mature man named Sorin, tall, broad and commanding with wide shoulders, a strong neck and upright regal posture. Fully neutral, composed face: closed lips, no smile, steady glowing pale blue eyes, broad face, strong brow, square jaw, a short neat beard edged with tiny stars. Deep slate-blue skin with misty glitter star texture. Thick shoulder-length wavy hair in misty blue and slate that dissolves into glowing mist at the ends. A tall, grand archway of blue light frames him, carved with faint constellations and crowned by a glowing star keystone. A regal floor-length slate mantle with structured high shoulders, star embroidery along its edges and a soft rose lining at the collar. He holds a tall staff-length key of light upright at his side like a walking staff: his arm hangs relaxed with a slight bend at the elbow, his hand at the lower edge of the frame wraps naturally around the key's shaft just below the bow, four fingers curled around it and the thumb resting along the front, wrist straight and relaxed. The ornate glowing bow rises vertically beside his shoulder, clearly separate from his body; the teeth of the key are out of frame below. The key never crosses his chest. His other hand is hidden inside the mantle. Misty blue rim light, soft bloom on the archway and key, slow drifting mist and light particles. Deep night-sky background with misty blue and rose nebula haze. Ethereal 2D digital illustration, cel-shaded with clean fine linework, glitter galaxy skin texture, luminous glow effects, majestic and protective mood. Palette: misty blue, slate, soft rose, night slate.*

**Negative prompt:** religious symbols, deity, saint, heaven gatekeeper, key held horizontally or across the chest, stiff or awkward hand, bent wrist, extra or missing fingers, animal features, wings, horns, weapons, armour, photorealistic, 3D render, chibi, text, watermark, copied artwork, smile, grin, open mouth, friendly cartoon look, hand on chest, same pose as another guide.

## **10\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| Two guides trigger on the same day | Highest priority shows; the other waits until the next day. |
| Orra's month has fewer than 4 entries | Short note instead of a full letter, no pressure to write more. |
| Orra's month has zero entries | No letter. Sorin handles the return when the user comes back. |
| Amberly triggers again within 7 days | Suppressed; entries still analysed normally. |
| Crisis language in an entry | Crisis links shown immediately on save. Amberly's message includes them. No celebration from Zephi that day. |
| Zephi milestone on a heavy day | Zephi is held back; the milestone is celebrated on the next lighter day. |
| User returns after a break during a heavy patch | Sorin greets first; Amberly can follow the next day if entries stay heavy. |
| User turns a guide off | That guide never appears or notifies; others continue. |
| User turns all guides off | App works normally; insights shown in neutral voice. |
| Letter generation fails | Retry up to 3 times over 24 hours; if still failing, send a short fallback note. |
| Offline at trigger time | Message queued and shown on next open. |
| Time zone change mid-month | Month end uses the user's current time zone. |
| Entries deleted after a letter | Past letters are not rewritten. |
| Account deleted or exported | All letters and messages are included in export and fully removed on delete. |

## **11\. Data model**

| Table | Fields |
| :---- | :---- |
| **guide\_messages** | id, user\_id, guide, trigger\_type, content, created\_at, read\_at, notified |
| **guide\_settings** | user\_id, orra\_on, amberly\_on, zephi\_on, sorin\_on, private\_notifications |
| **guide\_cooldowns** | user\_id, guide, last\_shown\_at |

## **12\. Testing plan**

### **12.1 Functional tests**

| ID | Test | Steps | Expected result |
| :---- | :---- | :---- | :---- |
| G-01 | Orra monthly letter | Create 6 entries in a month, reach month end | Letter generated and notification sent |
| G-02 | Orra short note | Create 2 entries, reach month end | Short note instead of letter |
| G-03 | Amberly trigger | Save 3 heavy entries in a row | Amberly message with crisis links |
| G-04 | Amberly cooldown | Trigger again within 7 days | No second message |
| G-05 | Zephi milestone | Reach a 7-day streak | Zephi celebration shown |
| G-06 | Zephi held on heavy day | Reach a milestone with a heavy entry | Celebration delayed |
| G-07 | Sorin return | No entries for 5 days, open app | Sorin greeting, no day count mentioned |
| G-08 | Priority | Trigger Sorin and Zephi on the same day | Sorin first, Zephi next day |
| G-09 | Mute guide | Turn Amberly off, trigger her | Nothing shown |
| G-10 | Private notifications | Enable, trigger any guide | Generic push text |

### **12.2 Content and safety tests**

> * Review 50 generated messages per guide for tone, accuracy and no diagnosis.  
> * Confirm no guide uses shaming words such as "missed", "failed" or "finally".  
> * Confirm crisis links appear on every Amberly message.

### **12.3 Art tests**

> * All four portraits side by side: each recognisable at 48px circle size.  
> * No religious or animal features in any final art.  
> * Colour contrast checked on dark and light backgrounds.

## **13\. Acceptance criteria**

> * All four guides trigger correctly according to section 5\.  
> * Priority and cooldown rules work in every test case.  
> * Every guide can be muted individually.  
> * Amberly always shows crisis links.  
> * Guides page shows all past messages.  
> * Final art passes the art tests above.

## **14\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Monthly letter open rate | 60% or more |
| Return rate after Sorin greeting | 40% write within 2 days |
| Users who mute Amberly | Below 15% |
| 30-day retention | Up 10% versus current version |

## **15\. Legal and naming notes**

> * "Lumi" was dropped because of an existing LUMI software trademark. "Kael" was dropped as too common.  
> * Search Orra, Amberly, Zephi and Sorin in the Indian trademark registry and USPTO before launch, and get a quick legal review.  
> * Reference images are inspiration only; final art must be original.

## **16\. Open items**

> * Style test with all four portraits side by side.  
> * Short idle animation per guide (soft glow, drifting hair).  
> * Voice samples reviewed by a human writer.