# **Emote Cycle Tracking: Product Requirements Document**

**Version:** 1.0   **Owner:** Shreya   **Status:** Draft for review   **Source design:** Cycle boards on the Emote design canvas (Cycle, Cycle-Period, Cycle-Luteal, Cycle-Setup 1 to 3\) and the Figma file "Emote Cycle v2"   **Related:** Master Context Doc, Notifications PRD v1, Theme and Colour System v1

## **Contents**

> 1. Purpose  
> 2. Principles  
> 3. Who it is for and how it is turned on  
> 4. Screens at a glance  
> 5. Setup flow  
> 6. Cycle home and the cycle ring  
> 7. Period start and end  
> 8. Today's check-in  
> 9. The four phases  
> 10. Predictions and logic  
> 11. History and patterns  
> 12. Share with your doctor  
> 13. When to check in with a doctor  
> 14. Journal and Insights connection  
> 15. Notifications  
> 16. Settings and privacy  
> 17. States  
> 18. Edge cases  
> 19. Data model  
> 20. Visual design  
> 21. Testing plan  
> 22. Acceptance criteria  
> 23. Success metrics  
> 24. Open items

## **1\. Purpose**

Cycle tracking lets people who menstruate log their cycle and see how their body, mood and writing move together across each phase. It sits **beside the journal**: the cycle is one more lens on entries, not a separate health app.  
**Header line:** "Your body, your writing, side by side. Private to your account, and not medical advice."

## **2\. Principles**

> * **Optional and inclusive:** asked as "Do you want to track a cycle?", never by gender. Off by default.  
> * **Private:** "Private to your account. Never shared, never used for ads."  
> * **Honest:** "For noticing patterns. Not medical advice, not contraception." Phase copy says "many people notice", never "you will feel".  
> * **Light:** every check-in field is optional; rough answers are fine.  
> * **Patterns, not flaws:** heavier days before a period are shown as something to plan around.  
> * **Separate from the moon:** the moon feature was dropped; the cycle does not drive any galaxy visuals.

## **3\. Who it is for and how it is turned on**

| Entry point | Behaviour |
| :---- | :---- |
| **Onboarding** | Optional question: "Do you want to track a cycle?" with Yes / Not now. "Not now" hides Cycle from navigation. |
| **Settings** | "Cycle tracking" switch. Turning it on starts Setup; turning it off hides Cycle and stops reminders. |
| **Navigation** | When on, "Cycle" appears in the Contents drawer. Label under the title: "Cycle · only you can see this". |

Users who never turn it on still get all journal-based mood insights.

## **4\. Screens at a glance**

| Screen | Purpose | Concept board / Figma screen |
| :---- | :---- | :---- |
| **Setup (3 steps)** | Last period, usual cycle length, period length | Cycle-Setup, Setup2, Setup3 / 1.1 to 1.3 |
| **Cycle home** | Ring, current phase, status, main actions | Cycle (mid-cycle) / 2.1 Today |
| **Period day** | Home while a period is ongoing, one-tap flow | Cycle-Period / 2.4 |
| **Late luteal** | Home a few days before the next period | Cycle-Luteal |
| **Today's check-in** | Flow, pain, body, mood, energy, cravings, products | Check-in panel / 2.2 Log sheet, 2.3 Logged |
| **The four phases** | Phase guide with "You are here" | Phases section / 3.3 Phase guide |
| **History** | Last six cycles, averages, pattern line | History section / 3.4 Patterns |
| **Calendar and day detail** | Month view with markers and that day's journal | Figma 3.1, 3.2 |
| **Looking ahead** | Next period, ovulation, likely PMS days | Looking ahead section |
| **Doctor report** | PDF of dates, flow and symptoms | Share with your doctor / 3.5 |

**Layout:** on laptop (1024px and up) these sit on one scrolling page with a left rail; on mobile they split into Today, Calendar and Patterns tabs, as in the Figma file.

## **5\. Setup flow**

**Intro:** "Your cycle, beside your words." / "Three quick questions. Then Emote can show how your energy, mood and writing move through each phase." A live preview shows the ring and the chosen length ("28 day cycle"). Progress bar: "Step 1 of 3".

| Step | Question | Inputs | Notes |
| :---- | :---- | :---- | :---- |
| **1** | "When did your last period start?" | Month calendar (past dates only, previous month reachable), "It started today", "I don't remember" | Shows "Started 1 Nov · 6 days ago". "I don't remember" shows: "No problem. Just tap 'Period started' on the Cycle page next time it begins." |
| **2** | "How long is your cycle, usually?" | About 26 days / About 28 days (default) / About 30 days / 32 days or more / It varies or not sure | Helper: "From the first day of one period to the day before the next. Most are somewhere between 21 and 35 days." "It varies" uses 28 until real data exists. |
| **3** | "And how many days does your period last?" | 3, 4, 5 (default), 6, 7 days | Summary card: Last period, Cycle and period length, "Next period, roughly: around 29 Nov". |

> * **Buttons:** Back (steps 2 and 3), Skip for now, Continue; step 3 shows "Start tracking".  
> * **Reassurance lines:** privacy line, "Rough answers are fine. Predictions learn from what you log.", and the not-medical-advice line.  
> * **Skip for now:** Cycle opens in an empty state with a "Period started" button and no predictions.

## **6\. Cycle home and the cycle ring**

### **6.1 Header**

> * Phase badge in the phase colour: "Follicular phase · day 7".  
> * Status line, for example: "Last period: 1 Nov to 5 Nov · next expected around 30 Nov."  
> * Primary and secondary buttons that change with state (section 7).

### **6.2 The ring**

| Element | Meaning |
| :---- | :---- |
| **Day dots** | One dot per day of the current cycle, clockwise from the top |
| **Phase arcs** | Four coloured arcs around the ring: Menstrual, Follicular, Ovulatory, Luteal |
| **Filled pink dots** | Logged period days; fuller pink \= heavier flow (Spotting 30%, Light 50%, Medium 75%, Heavy 100%) |
| **Dashed pink dots** | Estimated period days |
| **Today** | Highlighted with an accent ring |
| **Small inner dots** | Journal tone that day: warm for lighter, cool blue for heavier, neutral grey for mixed |
| **Centre** | "Day 7" with a note: "of about 29", "period, day 2" or "period in about 6 days" |

**Legend:** Menstrual, Follicular, Ovulatory, Luteal, Estimated period, and the line "Fuller pink days had heavier flow · small dots show your journal tone".  
**Accessibility:** each day dot has a label such as "Day 2, heavy flow, today".

## **7\. Period start and end**

| State | Primary button | Secondary button | Status line |
| :---- | :---- | :---- | :---- |
| **Not on period** | "Period started today" | "Edit dates" | Last period dates and next expected date |
| **On period** | "Period ended today" | "Still going" | "Period started 6 Nov. Log your flow each day, and tap above when it ends." |

> * Tapping "Period started today" starts a new cycle, sets flow to Medium (editable) and switches to the period state.  
> * "Edit dates" lets users fix a start or end date on a calendar, including past cycles.  
> * If no end is tapped, the period ends automatically after the user's usual length, and after 10 days the app asks whether it has ended.

## **8\. Today's check-in**

**Title:** "Today's check-in" with "3 logged · all optional". **Footer:** "Saved next to tonight's journal entry, so Insights can show how your body and your writing move together."

| Group | Type | Options |
| :---- | :---- | :---- |
| **Flow** | Single, large tiles with drop icons | None, Spotting, Light, Medium, Heavy |
| **Pain** | Single | Mild, Moderate, Severe (tap again to clear) |
| **Body** | Multi | Cramps, Low back, Headache, Bloating, Tender breasts, Acne, Nausea |
| **Mood** | Multi | Calm, Sensitive, Irritable, Anxious, Low, Confident |
| **Energy and sleep** | Multi | Low, Steady, High, Tired, Restless, Slept well |
| **Cravings and digestion** | Multi | Cravings, More hungry, Less hungry, Upset stomach |
| **Products used** ("helps you plan") | Multi | Pad, Tampon, Cup, Period underwear, Disc |

> * Every field is optional; the counter shows how many are logged.  
> * One check-in per day, editable all day, following the same day boundary as journaling (Streaks PRD).  
> * On mobile, the check-in opens as a sheet; "+ more" reveals the less common groups.  
> * Check-ins do not count towards the journaling streak.

## **9\. The four phases**

**Intro:** "What many people notice in each phase, alongside what your own entries show. Everyone's cycle is different; these are common patterns, not rules." The current phase card is highlighted with "You are here".

| Phase | Days (28 to 29 day cycle) | Hormones | Body | Mind and mood | Might help |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Menstrual** | Days 1 to 5 | Oestrogen and progesterone at their lowest | Bleeding, cramps, lower-back ache, tiredness, sometimes headaches or bloating | Feelings can sit closer to the surface; many want more quiet | Warmth, rest, gentle movement, iron-rich food, an earlier night |
| **Follicular** | Days 6 to 13 | Oestrogen rising | Energy usually returns; skin often clearer, sleep steadier | Many notice better focus, motivation and a brighter mood | New plans, harder workouts, social things put off |
| **Ovulatory** | Around days 14 to 16 | Oestrogen peaks, an egg is released | Some feel a brief one-sided twinge or more discharge; energy often highest | Often the most social, confident days | Conversations, presenting, connecting |
| **Luteal** | Days 17 to end | Progesterone rises, then both fall | Steady at first; in the last 5 to 7 days bloating, tender breasts, cravings, poorer sleep | Irritability, worry or tearfulness can build, then ease once the period starts | Lighter plans, regular meals, movement, kindness to yourself |

**In your journal line:** each card ends with a personal line generated from the user's own entries, for example "Your entries in the last week before a period are heavier and mention sleep twice as often." It appears only when there is enough data (section 14); otherwise: "Keep writing and logging; your own pattern will appear here."  
Phase lengths scale with the user's cycle: ovulation is placed by prediction (section 10), not fixed days.

## **10\. Predictions and logic**

| Item | Rule |
| :---- | :---- |
| **Cycle length** | Average of the last 6 completed cycles; setup answer until 1 cycle is logged |
| **Period length** | Average of the last 6 logged periods; setup answer until then |
| **Next period** | Last start \+ average cycle length, shown as "around 30 Nov" |
| **Ovulation** | Next predicted start minus 14 days |
| **Fertile window** | Ovulation minus 5 days to ovulation plus 1 day (used for phase placement only, never shown as contraception) |
| **Likely PMS days** | The 5 days before the next predicted period, with "based on your last N cycles" |
| **Irregular cycles** | If the last 6 cycles vary by more than 7 days, show ranges ("between 27 Nov and 4 Dec") instead of single dates |
| **Late period** | 3 days after the predicted start with no log: gentle in-app prompt "Has your period started?" (Yes, pick date / Not yet) |
| **Ongoing period** | After 10 days with no end logged: "Has your period ended?" |

**Looking ahead card:** Next period (dashed dot), Estimated ovulation (gold dot), Likely PMS days (lilac dot), each with a date and "in 23 days". Footer: "Estimates from your past cycles. They get better as you log, and they are not a method of contraception." Toggle: "Remind me 2 days before my period".

## **11\. History and patterns**

> * **Your last six cycles:** one bar per cycle (month, total length, period part in pink), plus "Average 29 days · period 5 days".  
> * **Pattern line:** plain-language summary, for example "Your cycles have stayed within 28 to 31 days. Day 2 is usually your heaviest."  
> * **Patterns (mobile tab):** averages, cycle-length bars and "most logged" symptoms per phase.  
> * **Calendar:** filled pink for logged period days, dashed for estimated, small dots for check-ins and journal tone; tapping a day opens a detail sheet with that day's log and "That night you wrote" with an entry preview.

## **12\. Share with your doctor**

> * "A clean PDF of your cycle dates, flow and symptoms. Journal text is never included."  
> * Button: "Create report". User picks a date range (default last 6 cycles).  
> * Includes: cycle start and end dates, cycle and period lengths, daily flow, pain and body symptoms, averages.  
> * Excludes: journal text, mood words from entries, guides and planets. Mood check-in tags are an optional toggle, off by default.  
> * Generated on demand, downloaded to the device, not stored on the server after download.

## **13\. When to check in with a doctor**

A calm note always available at the bottom of Cycle:  
*"If you're soaking through a pad or tampon every hour or two, bleeding longer than 7 days, in pain that stops you doing daily things, or you've missed three periods in a row. Low mood that lifts when your period starts but feels severe is also worth mentioning."*

> * Shown more prominently (not as an alert) when logs match: Heavy flow 3+ days in a row, period over 7 days, Severe pain logged 2+ cycles, or no period for 3 predicted cycles.  
> * Never diagnoses, never names a condition. Crisis links stay available as everywhere in Emote.

## **14\. Journal and Insights connection**

> * Each check-in is stored by date, next to that day's journal entry.  
> * Each journal entry is stamped with cycle day and phase at save time (only for users with Cycle on).  
> * Insights gains a "By phase" view: average entry tone, top emotions and top themes per phase.  
> * **Minimum data** before any personal pattern or "In your journal" line: 2 completed cycles and 8 journal entries.  
> * Copy frames patterns as information: "Your stars run dimmer in the last week before a period" is a pattern to plan around.  
> * The AI chat can answer cycle questions about the user's own logs only when Cycle is on; it never gives medical advice.  
> * Cycle data never changes stars, planets or streaks.

## **15\. Notifications**

| Notification | Text | Type |
| :---- | :---- | :---- |
| **Period reminder** (opt-in) | "Your period may start in about 2 days." | Push, priority with daily reminder level |
| **Late period check** | "Has your period started?" | In-app only |
| **Period end check** | "Has your period ended?" | In-app only |

> * All follow the Notifications PRD: max 2 pushes a day, quiet hours, single scheduler.  
> * **Private mode:** the word "period" never appears on the lock screen; text becomes "You have a new message in Emote."  
> * No cycle push is sent during pause mode or when Cycle is off.

## **16\. Settings and privacy**

| Setting | Default |
| :---- | :---- |
| Cycle tracking on or off | Off |
| Usual cycle length and period length (editable) | From setup |
| Period reminder and days before | Off, 2 days |
| Show predictions (next period, ovulation, PMS) | On |
| Show fertile and ovulation info | On (can be hidden) |
| Pause cycle tracking (no reason asked) | Off |
| Delete all cycle data | Action with confirmation |

> * Cycle data is stored separately with strict row-level security, included in export, and fully removed when deleted or when the account is deleted.  
> * Never used for ads, never shared, never used to train anything outside the user's own insights.  
> * Turning Cycle off keeps data for 30 days (so it can be turned back on), then asks before deleting. Open item to confirm.

## **17\. States**

| State | What the user sees |
| :---- | :---- |
| **Not set up** | Setup intro with Start and "Not now" |
| **Setup skipped / unsure start** | Empty ring, "Period started" button, no predictions |
| **Mid-cycle** | Ring, phase badge, Period started today / Edit dates |
| **On period** | Flow pre-selected, Period ended today / Still going |
| **Late luteal** | Centre note "period in about 6 days", PMS days highlighted |
| **Late period** | Gentle "Has your period started?" card |
| **Irregular** | Date ranges instead of single dates, note that ranges narrow with logging |
| **Not enough data** | Phase cards without "In your journal" lines; history shows "Log 2 cycles to see your pattern" |
| **Paused** | Cycle page shows "Tracking paused" with Resume; no predictions or reminders |

## **18\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| User picks "I don't remember" | No predictions until the first "Period started" tap |
| Cycle length "It varies" | Use 28 days with ranges until 2 cycles are logged |
| Period started earlier than predicted | New cycle starts on the logged date; predictions recalculate; no "early" warning copy |
| Period logged late (backdated start) | Allowed; history and phases recalculate |
| Two "Period started" taps a few days apart | Second within 10 days of the first is treated as an edit prompt, not a new cycle |
| Spotting only between periods | Logged as spotting; does not start a new cycle unless the user taps "Period started" |
| Very short (under 21\) or long (over 45\) cycle | Recorded as is, excluded from averages only if the user marks it as unusual; doctor note may become more visible |
| No period for 3 predicted cycles | Predictions pause, gentle doctor note, option to pause tracking |
| Pregnancy, perimenopause, hormonal contraception | User can pause tracking anytime with no reason; predictions never assume a cause |
| Check-in without a journal entry | Saved by date; links to the entry if one is written later that day |
| Journal entry deleted | Check-in stays; "That night you wrote" disappears |
| Time zone change | Dates follow the user's day boundary; no duplicate or missing day |
| Cycle turned off then on | Old data restored if within the retention window; setup skipped if data exists |
| Crisis language in that day's entry | Crisis links shown as usual; cycle copy never links the crisis to the phase |
| Doctor report with no data | Button disabled with "Log at least one period to create a report" |

## **19\. Data model**

| Table | Fields |
| :---- | :---- |
| **cycle\_settings** | user\_id, enabled, usual\_cycle\_len, usual\_period\_len, len\_unsure, reminder\_on, reminder\_days\_before, show\_predictions, show\_fertile, paused, updated\_at |
| **periods** | id, user\_id, start\_date, end\_date, end\_source (user, auto), is\_unusual, created\_at |
| **cycle\_day\_logs** | user\_id, date, flow, pain, body\[\], mood\[\], energy\_sleep\[\], cravings\_digestion\[\], products\[\], updated\_at (unique on user\_id \+ date) |
| **entries (existing)** | add cycle\_day and cycle\_phase, stamped at save time when Cycle is on |

Predictions are calculated on read from periods and settings, not stored.

## **20\. Visual design**

> * Follows the Theme and Colour System: pure black background, soft glows, Instrument Serif headings, Inter UI.  
> * **Phase colours:** Menstrual rose \#D9909A, Follicular sage \#9CC3A6, Ovulatory gold \#F0B866, Luteal lilac \#B7A6DE.  
> * **Journal tone dots:** warm \#F0A35E (lighter), cool \#8FB3D9 (heavier), grey \#A8957D (mixed).  
> * Pink is used only for flow; phase never shown by colour alone (labels always present).  
> * Touch targets at least 44px; flow tiles 64px tall; check-in chips 38px minimum.  
> * Calm, non-clinical feel: no red alerts, no medical icons.

## **21\. Testing plan**

| ID | Test | Expected result |
| :---- | :---- | :---- |
| C-01 | Complete setup with 1 Nov, 28 days, 5 days | Next period around 29 Nov; ring on correct day and phase |
| C-02 | Setup with "I don't remember" | No predictions; Period started button shown |
| C-03 | Tap Period started today | New cycle, period state, flow Medium selected |
| C-04 | Tap Period ended today | Period closed, mid-cycle state |
| C-05 | No end for 10 days | "Has your period ended?" prompt |
| C-06 | No start 3 days after prediction | "Has your period started?" prompt, no push |
| C-07 | Log 6 cycles of 26 to 35 days | Irregular; ranges shown |
| C-08 | Check-in with flow, pain and 3 tags | Counter shows 5; saved by date; visible in day detail |
| C-09 | 2 cycles and 8 entries reached | "In your journal" lines and By phase insights appear |
| C-10 | Create doctor report | PDF has dates, flow, symptoms; no journal text |
| C-11 | Private notifications on, reminder fires | Lock screen shows generic text only |
| C-12 | Turn Cycle off | Hidden from navigation, reminders stop, data retained per policy |
| C-13 | Delete all cycle data | All cycle tables cleared; entries lose phase stamps |
| C-14 | Screen reader on the ring | Each day announced with day, flow and today |

## **22\. Acceptance criteria**

> * Cycle is off by default and asked about without reference to gender.  
> * Setup completes in 3 steps, and every step can be skipped.  
> * Predictions follow section 10 exactly, with ranges for irregular cycles.  
> * All check-in fields are optional and saved by date.  
> * Doctor report never contains journal text.  
> * No medical claims or contraception claims anywhere in the copy.  
> * All tests in section 21 pass.

## **23\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Users who turn Cycle on and finish setup | 70% of those who start it |
| Cycle users logging at least one check-in per period | 60% |
| Prediction accuracy after 3 cycles (within 3 days) | 75% |
| Cycle users who turn it off within 30 days | Below 20% |

## **24\. Open items**

> * PMS window: the concept shows 6 days, the build spec says 5\. This PRD uses 5; confirm.  
> * Retention period after turning Cycle off (30 days proposed).  
> * Whether mood check-in tags can be included in the doctor report.  
> * Whether to offer an optional "on hormonal contraception" setting that hides ovulation and fertile info.  
> * Restyle the concept boards from the earlier brown palette to the black galaxy theme.  
> * Medical review of phase copy before launch.