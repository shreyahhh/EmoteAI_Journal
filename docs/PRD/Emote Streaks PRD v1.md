# **Emote Streaks: Product Requirements Document**

**Version:** 1.0   **Owner:** Shreya   **Status:** Draft for review   **Related:** Guides PRD v2, Stars and Planets PRD v2, Theme and Colour System v1

## **Contents**

> 1. Purpose  
> 2. Principles  
> 3. Core concepts  
> 4. Day boundary and reminders  
> 5. One entry per day  
> 6. Streak freezes  
> 7. When a streak breaks  
> 8. Pause mode  
> 9. Restore  
> 10. Milestones  
> 11. Screens and display  
> 12. Notifications  
> 13. Edge cases  
> 14. Data model  
> 15. Streak calculation logic  
> 16. Testing plan  
> 17. Acceptance criteria  
> 18. Success metrics  
> 19. Open items

## **1\. Purpose**

Streaks encourage a healthy daily journaling habit. The system is designed so a missed day never feels like losing everything: progress is protected by freezes, pause mode, a restore option and a total-days count that never goes down.

## **2\. Principles**

> * **No shaming:** no guilt messages, no "you lost your streak" alerts.  
> * **Progress is never erased:** stars, planets and total days always stay.  
> * **Simple:** no light trail or connected dots; streaks are shown as numbers and small icons.  
> * **Fair:** rules cannot be gamed to save a streak after the fact.

## **3\. Core concepts**

| Concept | Definition | Can it go down? |
| :---- | :---- | :---- |
| **Current streak** | Number of journaling days in a row, up to today | Yes, resets to 0 when broken |
| **Total days journaled** | Every day the user has ever written an entry | Never (only if an entry is deleted) |
| **Longest streak** | The user's best streak ever | Never |
| **Freeze** | Protects the streak for one missed day | Used up when applied |

**Example:** a user writes 40 days in a row, misses a week, then writes 3 more days. Current streak: **3**. Total days journaled: **43**. Longest streak: **40**.

## **4\. Day boundary and reminders**

### **4.1 Day boundary**

> * **Default:** a journaling day runs from 4:00 a.m. to 3:59 a.m. the next morning, so late-night writing counts as the same day.  
> * **Custom:** users can set their own day start and end time in Settings, at any time.  
> * **Takes effect tomorrow:** any change applies from the next day. Today always uses the old setting, so the change cannot save a streak that is about to break.  
> * **Message under the setting:** "Your new day end starts tomorrow."

### **4.2 Preferred journaling time and reminders**

> * Users choose a preferred journaling time, for example 9:00 p.m.  
> * A reminder notification is sent at that time if they have not written yet that day.  
> * Reminder time changes apply instantly, because they do not affect the streak.  
> * Reminders can be turned off.

## **5\. One entry per day**

> * Each journaling day has **one entry** only, so one star per day.  
> * If the user opens Write again on the same day, the app opens **today's entry** to continue writing.  
> * Added text is appended with a small time marker, for example "11:40 p.m.", and the entry is re-analysed.  
> * Prompt shown: "Add to today's entry".

## **6\. Streak freezes**

| Rule | Detail |
| :---- | :---- |
| **Earning** | 1 freeze for every 20 consecutive journaling days (day 20, 40, 60 and so on of the current streak) |
| **Limit** | Maximum 2 freezes held at once; extra ones are not earned while at the limit |
| **Applying** | Automatic. If a day ends with no entry and a freeze is available, one is used and the streak continues |
| **Counting** | A frozen day keeps the streak alive but does not add to the streak count or total days |
| **Multiple missed days** | One freeze per missed day. 2 missed days use 2 freezes; a 3rd missed day breaks the streak |
| **Display** | Small ice-blue crystal icons next to the streak number, one per freeze held |
| **After use** | Next open shows: "A freeze kept your streak safe yesterday." |

## **7\. When a streak breaks**

> * Current streak resets to 0; total days and longest streak stay.  
> * All stars and planets stay exactly as they were.  
> * No break notification is sent.  
> * On the next open, Sorin welcomes the user back (see Guides PRD).  
> * If a restore is available, a gentle option appears: "Restore your streak".

## **8\. Pause mode**

| Rule | Detail |
| :---- | :---- |
| **How** | One tap in the streak screen or Settings. No reason needed |
| **Effect** | Streak is frozen in place; missed days do not use freezes or break the streak |
| **Writing while paused** | Allowed. Entries count towards total days, not the streak |
| **Length** | As long as needed |
| **Ending** | One tap to resume; streak continues from where it was |
| **Must be started in advance** | Pause starts from the current day; it cannot be applied to days already missed |
| **Reminders** | Paused automatically during pause mode |

## **9\. Restore**

| Rule | Detail |
| :---- | :---- |
| **Frequency** | One restore every 6 months |
| **Self-serve** | No questions asked, no approval needed |
| **Window** | Must be used within 7 days of the streak breaking (proposed) |
| **Effect** | Streak returns to its value before the break; missed days are not added |
| **Countdown** | Settings shows when the next restore becomes available |
| **Support fallback** | For bugs that wrongly break a streak, users can email support; handled by a human |

## **10\. Milestones**

| Streak | Celebration | Reward |
| :---- | :---- | :---- |
| 7 days | Zephi message | Badge |
| 14 days | Zephi message | Badge |
| 20 days | In-app moment | First freeze |
| 30 days | Zephi message, burst glow | Badge |
| 60 days | Zephi message | Badge |
| 100 days | Zephi message, special sun glow for 24 hours | Badge |

Total days milestones (50, 100, 250, 365\) are celebrated too, so returning users still get moments.

## **11\. Screens and display**

> * **Home / galaxy:** small streak chip near the sun showing the current streak and freeze crystals.  
> * **Streak screen:** current streak, total days, longest streak, freezes held, days until next freeze, pause button, restore status.  
> * **Settings:** day boundary, preferred journaling time, reminders on or off, pause mode.  
> * Colours follow the Theme doc: streak numbers in starlight white, freeze crystals ice blue \#BFE8FF.

## **12\. Notifications**

| Trigger | Text |
| :---- | :---- |
| **Preferred time reminder** | "Your sky is waiting. How was today?" |
| **Freeze earned** | "20 days\! You earned a freeze." |
| **Freeze used** | In-app only: "A freeze kept your streak safe yesterday." |
| **Milestone** | Sent through Zephi (Guides PRD) |
| **Restore available** | In-app only, never pushed |
| **Streak broken** | None |

Maximum one streak-related push per day. Reminders are skipped if the user already wrote that day.

## **13\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| Writes at 9 p.m. and again at 12:30 a.m. (default day) | Same day; second session adds to the same entry |
| Changes day end to save today's streak | Not possible; change applies tomorrow |
| Travels to a new time zone | Day boundary follows the device's current time zone; a day can never be counted twice |
| Offline save | Counted for the day it was written once synced |
| Backdated entry | Counts towards total days, never towards the streak |
| Deletes today's only entry | Today no longer counts; streak recalculated |
| Deletes a past entry | Total days decreases; current streak is not changed retroactively |
| Very short entry (1 word) | Counts for the streak |
| Empty entry saved | Does not count |
| Freeze and pause both available | Pause takes priority; freezes are not used during pause |
| Already holding 2 freezes at day 40 | No new freeze earned |
| Restore requested after 7 days | Not allowed; message explains the window |
| Restore used, streak breaks again within 6 months | No restore available; countdown shown |
| Bug breaks the streak | Support email fallback restores it without using the 6-month restore |
| Account deleted or exported | Streak history included in export, removed on delete |

## **14\. Data model**

| Table | Fields |
| :---- | :---- |
| **streak\_state** | user\_id, current\_streak, longest\_streak, total\_days, freezes\_held, last\_entry\_day, paused, paused\_since, last\_restore\_at, broken\_at, pre\_break\_streak |
| **day\_settings** | user\_id, day\_end\_time, effective\_from, timezone |
| **reminder\_settings** | user\_id, preferred\_time, reminders\_on |
| **streak\_events** | user\_id, type (freeze\_earned, freeze\_used, broken, restored, paused, resumed), day, created\_at |

## **15\. Streak calculation logic**

> 1. At each user's day end, a scheduled job checks whether that day has an entry, using the day setting active on that day.  
> 2. If yes: current streak \+1, total days \+1; if streak is a multiple of 20 and freezes held is below 2, add a freeze.  
> 3. If no and paused: nothing changes.  
> 4. If no and a freeze is held: use one freeze, log the event, streak unchanged.  
> 5. If no and no freeze: save pre\_break\_streak, set streak to 0, set broken\_at.  
> 6. The same check also runs on app open, in case the scheduled job was missed.

## **16\. Testing plan**

| ID | Test | Steps | Expected result |
| :---- | :---- | :---- | :---- |
| K-01 | Streak grows | Write 3 days in a row | Streak 3, total 3 |
| K-02 | Same-day writing | Write at 9 p.m. and 12:30 a.m. | One entry, streak \+1 only |
| K-03 | Freeze earned | Reach 20 days | 1 freeze, notification sent |
| K-04 | Freeze limit | Reach 60 days without using any | Still 2 freezes |
| K-05 | Freeze used | Miss 1 day with 1 freeze | Streak kept, freeze 0, in-app message |
| K-06 | Break | Miss 1 day with no freeze | Streak 0, total unchanged, no push |
| K-07 | Day end change | Change day end at 11 p.m. | Applies tomorrow only |
| K-08 | Pause | Pause, miss 5 days, resume | Streak unchanged, no freezes used |
| K-09 | Restore | Break, restore within 7 days | Streak back to pre-break value |
| K-10 | Restore cooldown | Try a second restore within 6 months | Blocked, countdown shown |
| K-11 | Reminder | Set 9 p.m., do not write | Reminder at 9 p.m. |
| K-12 | Reminder skipped | Write at 8 p.m. | No reminder |
| K-13 | Time zone | Change device time zone mid-day | No double count, no false break |
| K-14 | Backdate | Add an entry for 3 days ago | Total \+1, streak unchanged |

## **17\. Acceptance criteria**

> * Streak, total days and longest streak always match the rules in sections 3 and 15\.  
> * Freezes earn, cap and apply automatically as in section 6\.  
> * Day boundary changes never affect the current day.  
> * One entry per day is enforced.  
> * No guilt or break notifications are ever sent.  
> * All tests in section 16 pass.

## **18\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Users with a 7+ day streak | 35% of active users |
| Users returning within 7 days after a break | 50% or more |
| Reminder to entry conversion | 25% or more |
| Streak-related support tickets | Below 1% of users per month |

## **19\. Open items**

> * Confirm the 7-day restore window.  
> * Decide whether pause mode needs a maximum length.  
> * Badge designs for milestones.