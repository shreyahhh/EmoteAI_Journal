# **Emote Stars and Planets: Product Requirements Document**

**Version:** 2.0   **Owner:** Shreya   **Status:** Draft for review   **Related:** Emote Guides PRD v2

## **Contents**

**Part A: Stars**

> 1. Concept  
> 2. Goals  
> 3. How a star is made  
> 4. Interactions  
> 5. Notifications  
> 6. Edge cases  
> 7. Data model  
> 8. Testing plan  
> 9. Acceptance criteria  
> 10. Success metrics

**Part B: Planets**

> 11. Concept  
> 12. The eight planets  
> 13. How entries are assigned  
> 14. Assignment examples  
> 15. Planet growth and appearance  
> 16. Notifications  
> 17. Edge cases  
> 18. Data model  
> 19. Testing plan  
> 20. Acceptance criteria  
> 21. Success metrics

# **Part A: Stars**

## **1\. Concept**

The user is the **sun** at the centre of their own galaxy. Every saved journal entry becomes a **star**. Stars are moments; planets (Part B) are the lasting parts of life. Guides are covered in the Guides PRD.

## **2\. Goals**

> * Make every entry feel kept and visible.  
> * Let users see how they have felt over time at a glance.  
> * Reuse the analysis Emote already runs on save: emotions, themes, sentiment and mood.

## **3\. How a star is made**

| Property | Driven by | Rule |
| :---- | :---- | :---- |
| **Colour** | Dominant emotion | See emotion colour table below |
| **Brightness** | Emotion intensity | 0.3 to 1.0; low intensity is dimmer but never invisible |
| **Size** | Word count | Small under 100 words, medium 100 to 400, large over 400 |
| **Position** | Date | Each month is one spiral arm growing outward from the sun; stars ordered by date within an arm |
| **Second ring** | Runner-up emotion | Thin outer ring if the second emotion is close to the first |

### **Emotion colours**

| Emotion | Colour | Emotion | Colour |
| :---- | :---- | :---- | :---- |
| **Joy** | Warm gold | **Anxiety** | Violet |
| **Calm** | Soft green | **Anger** | Red |
| **Love** | Rose | **Tired** | Grey-blue |
| **Sadness** | Deep blue | **Mixed or neutral** | Pale white |

## **4\. Interactions**

| Action | Result |
| :---- | :---- |
| **Tap a star** | Opens the entry, its emotion, themes, planets joined and edit history |
| **Pinch or scroll** | Zooms from this month's arm out to the whole galaxy |
| **Search** | Highlights matching stars and dims the rest |
| **Month filter** | Jumps to that month's arm |
| **Constellations** | Entries on the same specific topic, for example "new flat", are joined by thin lines; the user can name the constellation |
| **Light trail** | Consecutive days are joined by a glowing thread (streaks) |

## **5\. Notifications**

> * **On save:** in-app moment only, "A new star is in your sky." No push.  
> * **Optional weekly push:** "7 new stars this week. Your sky is growing."  
> * **First entry ever:** "Your galaxy begins."

## **6\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| Writing again on the same day | One entry per day: new text is added to today's entry, and the same star updates (see Streaks PRD) |
| Very short entry (under 10 words) | Still a star, smallest size; pale white if emotion is unclear |
| Analysis fails or offline | Pale white star with a "reading..." state, updated when analysis completes |
| Entry edited | Colour, brightness and size update; history kept |
| Entry deleted | Star fades out over 1 second; constellation links and planet counts update |
| Backdated entry | Placed in the correct month arm and date position |
| Mixed emotions | Strongest emotion sets colour; runner-up shows as a thin ring if close |
| Crisis language | Star created normally, crisis links shown, never visually marked as "bad" |
| Thousands of entries | Older arms render as soft dust until zoomed in |
| Long gap | Empty months collapse to a thin arm, no shaming |
| Export or delete account | All star data exported; fully removed on delete |

## **7\. Data model**

| Table | Fields |
| :---- | :---- |
| **stars** | entry\_id, user\_id, created\_at, emotion, second\_emotion, intensity, word\_count, size, arm\_month, position, constellation\_id |
| **constellations** | id, user\_id, name, topic, entry\_ids |

## **8\. Testing plan**

| ID | Test | Steps | Expected result |
| :---- | :---- | :---- | :---- |
| S-01 | Star created | Save an entry | Star appears with correct colour, size and position |
| S-02 | Size rules | Save entries of 50, 250 and 600 words | Small, medium and large stars |
| S-03 | Edit | Change a happy entry to sad | Star turns deep blue |
| S-04 | Delete | Delete an entry | Star fades out, counts update |
| S-05 | Backdate | Save an entry dated last month | Star in last month's arm |
| S-06 | Offline | Save with no network | Pale "reading..." star, updates later |
| S-07 | Search | Search a word in 3 entries | Those 3 stars highlighted |
| S-08 | Performance | Load 2,000 entries | Galaxy opens in under 2 seconds |

## **9\. Acceptance criteria**

> * Every saved entry produces exactly one star.  
> * Colour, brightness, size and position follow section 3\.  
> * All edge cases in section 6 behave as described.  
> * Galaxy loads in under 2 seconds with 2,000 entries.

## **10\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Users opening the galaxy weekly | 50% of active users |
| Star taps per session | 3 or more |
| 30-day retention | Up 10% versus current version |

# **Part B: Planets**

## **11\. Concept**

Stars are moments. **Planets** are the lasting parts of a user's life. Emote uses **eight real planets**, each with a quality taken from its classic astronomical and astrological meaning, not any religious meaning. Only meaningful entries join the planet whose quality they match. Every planet orbits the user, the sun.

## **12\. The eight planets**

| Planet | Quality | Traits | What maps here |
| :---- | :---- | :---- | :---- |
| **Venus** | Love and connection | Affection, romance, closeness, care | Partner, dating, crushes, breakups, close friends |
| **Earth** | Family and home | Belonging, roots, safety | Parents, siblings, children, relatives, home life, family events |
| **Mercury** | Learning and communication | Curiosity, thinking, speaking | Studies, exams, courses, reading, big conversations, presenting |
| **Saturn** | Work and responsibility | Discipline, duty, structure, pressure | Daily job, deadlines, workload, managers, chores, burnout |
| **Jupiter** | Growth, success and money | Opportunity, abundance, big wins | New job, promotion, offers, money wins or worries, big goals reached |
| **Mars** | Energy, body and drive | Strength, ambition, courage, anger | Fitness, health, sport, sleep, arguments, frustration |
| **Neptune** | Dreams and creativity | Imagination, intuition, wonder | Art, music, writing, hobbies, dreams, inspiration |
| **Uranus** | Change and new beginnings | Surprise, freedom, breaking routine | Travel, moving city, quitting something, trying something new |

### **Planet design and notifications**

| Planet | Design | Notification text |
| :---- | :---- | :---- |
| **Venus** | Soft rose and cream, swirling cloud bands, gentle pink glow | "Today's entry joined Venus. Love left a mark today." |
| **Earth** | Blue oceans, green land, thin white cloud layer | "Today's entry joined Earth. A moment with the people who are home." |
| **Mercury** | Small silver-grey, fine bright craters, faint shimmer | "Today's entry joined Mercury. You learned or said something that mattered." |
| **Saturn** | Pale gold with wide layered rings | "Today's entry joined Saturn. Another ring of effort." |
| **Jupiter** | Largest planet, amber and cream bands, slow-turning great spot | "Today's entry joined Jupiter. Something big is growing." |
| **Mars** | Rust red with dusty surface storms | "Today's entry joined Mars. Your fire showed up today." |
| **Neptune** | Deep blue with soft violet haze | "Today's entry joined Neptune. A little magic made it in." |
| **Uranus** | Pale cyan, tilted on its side, thin vertical ring | "Today's entry joined Uranus. Something is changing." |

### **Tie-break guidance**

> * **Saturn vs Jupiter:** everyday work goes to Saturn; big wins and opportunities go to Jupiter.  
> * **Mars vs feelings:** body and health go to Mars; emotional states stay on the star only.  
> * **Venus vs Earth:** romantic partner and friends go to Venus; family goes to Earth.

## **13\. How entries are assigned**

> 1. **Every entry is always a star.** Joining a planet is extra.  
> 2. **Scoring:** on save, the AI scores the entry against all eight planets from 0 to 1, based on meaning, not just keywords.  
> 3. **Threshold:** an entry joins a planet only if its score is **0.7 or higher** and the moment is meaningful (emotion intensity 0.5 or higher, or a clear life event such as a new job).  
> 4. **Maximum two planets:** the highest score is the primary planet; a second is added only if it also passes the threshold.  
> 5. **Ordinary days** that pass no threshold stay as stars only.

## **14\. Assignment examples**

| Entry | Scores | Result |
| :---- | :---- | :---- |
| "Got the job offer, and my partner surprised me with dinner" | Jupiter 0.92, Venus 0.81 | Jupiter (primary) and Venus (secondary) |
| "Normal day at the office" | Saturn 0.55 | Star only |
| "Huge fight with my brother about money" | Earth 0.85, Jupiter 0.62 | Earth only |
| "Ran my first 10k today\!" | Mars 0.90 | Mars |
| "Booked tickets to move to Bangalore" | Uranus 0.88, Saturn 0.40 | Uranus |
| "Feeling a bit low, nothing happened" | All below 0.5 | Star only |

## **15\. Planet growth and appearance**

| Property | Rule |
| :---- | :---- |
| **Visibility** | Faint outline until 3 entries, then fully visible |
| **Size** | Grows in 5 stages with entry count, capped so no planet dominates |
| **Surface mood** | Average feeling of last 10 entries: clear and calm for lighter, stormy for heavier; changes slowly |
| **Orbit distance** | Recently written-about planets orbit closer to the sun; quieter ones drift outward but never disappear |
| **Moons** | Goals appear as small moons around the relevant planet and light up when completed |
| **Tap a planet** | Shows its quality, all its entries, a mood-over-time line and linked goals |

## **16\. Notifications**

> * Sent a few minutes after save, **only** when an entry joins a planet.  
> * **Maximum one planet notification per day.** With two planets, the push names the primary; the app shows both.  
> * **First appearance:** "Jupiter has appeared in your galaxy." This also triggers Zephi.  
> * **Heavy entries:** no planet push; Amberly handles it if needed.  
> * **Private notifications on:** "A new entry joined your galaxy."  
> * All planet notifications can be turned off in Settings.

## **17\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| Entry matches 3 or more planets | Keep the top two only |
| Two planets score the same | Primary is the one with the stronger emotion link; if still tied, the one written about least recently |
| High score but low intensity | Star only, unless it is a clear event (job, move, breakup) |
| Wrong assignment | User can move the entry or remove it from all planets; corrections improve future scoring for that user |
| User adds an entry to a planet manually | Allowed, even if the score was low |
| Entry edited | Re-scored; planets update; no new notification |
| Entry deleted | Removed from its planets; size and mood update |
| Negative event (job loss, breakup) | Joins the right planet; notification wording stays gentle, never celebratory |
| Crisis language | No planet notification; crisis links shown |
| Very short clear event ("Got the job\!") | Can still join a planet |
| Analysis fails | Retried later; no notification until done |
| Backdated entry | Assigned normally, no notification |
| Planet unused for months | Stays at the outer orbit, dimmer, never removed |
| No planets yet | Eight faint outlines with "Planets appear as your life takes shape." |
| Sarcasm or ambiguity | AI reads the whole entry; low confidence means star only |
| About someone else's life | Maps only if it affects the user |

## **18\. Data model**

| Table | Fields |
| :---- | :---- |
| **planet\_assignments** | entry\_id, planet, score, is\_primary, source (ai or user), created\_at |
| **planet\_state** | user\_id, planet, entry\_count, size\_stage, avg\_mood, last\_entry\_at, visible |
| **planet\_corrections** | user\_id, entry\_id, from\_planet, to\_planet, created\_at |

## **19\. Testing plan**

### **19.1 Functional tests**

| ID | Test | Steps | Expected result |
| :---- | :---- | :---- | :---- |
| P-01 | Single planet | Save "Ran my first 10k today\!" | Joins Mars, notification sent |
| P-02 | Two planets | Save the job offer and dinner entry | Jupiter primary, Venus secondary, one push naming Jupiter |
| P-03 | Below threshold | Save "Normal day at the office" | Star only, no push |
| P-04 | Three matches | Save an entry about job, family and travel | Top two kept |
| P-05 | Daily cap | Save two planet entries in one day | Only one push |
| P-06 | First appearance | Third Jupiter entry | Jupiter becomes visible, appearance push, Zephi triggers |
| P-07 | Correction | Move an entry from Saturn to Jupiter | Counts update, correction stored |
| P-08 | Edit | Edit an entry so it no longer matches | Removed from planet, no push |
| P-09 | Heavy event | Save a breakup entry with very low sentiment | Joins Venus, no push, Amberly may trigger |
| P-10 | Private mode | Enable private notifications | Generic push text |

### **19.2 AI accuracy tests**

> * Label 200 sample entries by hand; AI must match the human primary planet in at least 85% of cases.  
> * False positives (ordinary entries joining a planet) below 10%.  
> * Test sarcasm, mixed-language entries (English and Hindi) and very short entries.

### **19.3 Visual tests**

> * All eight planets distinct at small sizes.  
> * Surface mood change visible but gradual.  
> * No planet larger than 20% of the screen at max size.

## **20\. Acceptance criteria**

> * Threshold and two-planet rules work exactly as in section 13\.  
> * All test cases in section 19.1 pass.  
> * AI accuracy targets in section 19.2 are met.  
> * Users can correct any assignment.  
> * Notification rules, caps and privacy mode work as described.

## **21\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Entries that join a planet | 30% to 50% |
| Correction rate | Below 10% |
| Planet notification open rate | 35% or more |
| Planet taps per week | 2 or more per active user |

