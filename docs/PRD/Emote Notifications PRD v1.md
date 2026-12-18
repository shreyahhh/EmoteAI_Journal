# **Emote Notifications: Product Requirements Document**

**Version:** 1.0   **Owner:** Shreya   **Status:** Draft for review   **Related:** Guides PRD v2, Stars and Planets PRD v2, Streaks PRD v1

## **Contents**

> 1. Purpose  
> 2. Principles  
> 3. Notification catalogue  
> 4. In-app only messages  
> 5. Daily limits and priority  
> 6. Timing and quiet hours  
> 7. Settings and controls  
> 8. Privacy  
> 9. Safety rules  
> 10. Deep links  
> 11. Edge cases  
> 12. Development watch-outs  
> 13. Data model  
> 14. Testing plan  
> 15. Acceptance criteria  
> 16. Success metrics

## **1\. Purpose**

One master plan for every notification in Emote, so guides, planets, streaks and reminders never pile up or feel pushy.

## **2\. Principles**

> * **Few and meaningful:** at most 2 push notifications per day.  
> * **Never guilt:** no "you missed", "you lost" or "finally".  
> * **Safety first:** heavy or crisis entries silence celebratory notifications.  
> * **User in control:** every type can be turned off.  
> * **Private:** lock-screen text never reveals journal content.

## **3\. Notification catalogue**

| ID | Type | Trigger | Text | Priority | Cap |
| :---- | :---- | :---- | :---- | :---- | :---- |
| N-01 | **Orra letter** | Last day of month | "Orra has your letter for October." | 4 | 1 a month |
| N-02 | **Amberly support** | 3 heavy entries in a row | "Amberly noticed things have felt heavy. Here if you want." | 1 | 1 per 7 days |
| N-03 | **Zephi milestone** | Streak or total-days milestone, new planet, goal completed | "Zephi has something to celebrate with you." | 5 | 1 a day |
| N-04 | **Sorin welcome** | Return after 4+ days away | "Sorin saved your spot." | 2 | 1 per return |
| N-05 | **Daily reminder** | Preferred journaling time, no entry yet | "Your sky is waiting. How was today?" | 3 | 1 a day |
| N-06 | **Planet joined** | Entry passes planet threshold | "Today's entry joined Jupiter. Something big is growing." | 6 | 1 a day |
| N-07 | **Planet appeared** | Planet becomes visible | "Jupiter has appeared in your galaxy." | 6 | 1 a day |
| N-08 | **Freeze earned** | Every 20-day streak | "20 days\! You earned a freeze." | 5 | 1 a day |
| N-09 | **Weekly recap** | Sunday evening, optional | "7 new stars this week. Your sky is growing." | 7 | 1 a week |
| N-10 | **Gentle nudge** | 3 days with no app open | "Your galaxy is still here whenever you are." | 3 | 1 per gap |

Lower number means higher priority.

## **4\. In-app only messages**

| Message | Shown when |
| :---- | :---- |
| "A new star is in your sky." | After saving an entry |
| "A freeze kept your streak safe yesterday." | Next open after a freeze is used |
| "Restore your streak" | After a break, if a restore is available |
| "Your new day end starts tomorrow." | After changing the day boundary |
| Both planets for a two-planet entry | Entry detail view |

## **5\. Daily limits and priority**

> * **Maximum 2 pushes per day** per user, across all types.  
> * If more trigger, the highest priority are sent; the rest are **moved to the next day** (guides) or **shown in-app only** (planets, recap).  
> * Guide notifications never stack: one guide push per day.  
> * The daily reminder is cancelled the moment an entry is saved.  
> * The gentle nudge (N-10) is skipped if Sorin will greet on the next open; never both.

## **6\. Timing and quiet hours**

| Rule | Detail |
| :---- | :---- |
| **Quiet hours** | Default 10:30 p.m. to 8:00 a.m., editable. Nothing is pushed in quiet hours except a reminder the user set inside them |
| **Planet push** | 3 to 5 minutes after save |
| **Orra letter** | Next morning after the user's month end, at 10 a.m. local |
| **Amberly** | Within 1 hour of the third heavy entry, outside quiet hours |
| **Sorin** | Shown on open; push only if the user enabled return messages |
| **Time zone** | Always the device's current time zone |

## **7\. Settings and controls**

> * Master switch: all notifications on or off.  
> * Per type: each guide, reminders, planets, streaks, weekly recap, nudges.  
> * Preferred journaling time and quiet hours.  
> * Private notifications on or off.  
> * Onboarding asks for permission only after the first entry, with a short explanation.

## **8\. Privacy**

> * Never include journal text, emotions or planet names that reveal sensitive topics on the lock screen when private mode is on.  
> * **Private mode text:** "You have a new message in Emote."  
> * Amberly's push never mentions mood words in private mode.  
> * Notification content is not sent to analytics.

## **9\. Safety rules**

| Situation | Rule |
| :---- | :---- |
| Crisis language detected | Crisis links shown in-app immediately; all celebratory pushes (N-03, N-06, N-07, N-08, N-09) blocked for 48 hours |
| Heavy entry | No planet or celebration push that day |
| Negative life event | Planet push text stays neutral, never celebratory |
| User mutes Amberly | Crisis links still appear in-app when needed |

## **10\. Deep links**

| Notification | Opens |
| :---- | :---- |
| Guide pushes | That guide's message screen |
| Daily reminder, nudge | Write screen (today's entry) |
| Planet pushes | The planet detail view |
| Freeze earned | Streak screen |
| Weekly recap | Galaxy, zoomed to this week |

## **11\. Edge cases**

| Scenario | Expected behaviour |
| :---- | :---- |
| Three or more pushes trigger in one day | Top 2 by priority sent; rest deferred or in-app |
| Milestone and Amberly same day | Amberly only; milestone held until a lighter day |
| Reminder time inside quiet hours | User's choice wins; reminder still sent |
| User writes just before reminder fires | Reminder cancelled; server checks again at send time |
| Phone offline at send time | Delivered when back online only if still relevant; stale reminders dropped |
| Multiple devices | Each push sent once per user, to all devices; reading on one clears it on others |
| Permission denied | All messages shown in-app; gentle re-ask in Settings only |
| Permission revoked later | Detect on open; no repeated pop-ups |
| Time zone travel | No duplicate reminders; month end uses current zone |
| Daylight saving change | Reminders stay at local clock time |
| Pause mode on | Reminders and nudges off; guides still allowed |
| Account deleted | All scheduled notifications cancelled immediately |
| App reinstalled | Old device token removed; no duplicates |
| Entry edited after planet push | No new or corrected push |
| Backdated entry | No pushes triggered |

## **12\. Development watch-outs**

> * **Single scheduler:** all notifications go through one service that enforces caps, priority, quiet hours and safety. Features never send pushes directly.  
> * **Idempotency:** each notification has a unique key (user, type, day) so retries never send twice.  
> * **Send-time check:** re-check conditions just before sending (entry written? user paused? crisis block?).  
> * **Time zones:** store times in UTC, calculate in the user's local zone; test daylight saving.  
> * **Device tokens:** clean up invalid tokens after failed sends.  
> * **Platforms:** web push, Electron desktop notifications and mobile push behave differently; test each.  
> * **Rate limits:** batch month-end Orra jobs so thousands of letters do not generate at once.  
> * **Logging:** log sent, deferred, dropped and opened events without storing message content.  
> * **Feature flags:** each notification type behind a flag for safe rollout.  
> * **Copy:** all text in one strings file for easy edits and translation.

## **13\. Data model**

| Table | Fields |
| :---- | :---- |
| **notification\_queue** | id, user\_id, type, priority, scheduled\_for, status (pending, sent, deferred, dropped), dedupe\_key, created\_at |
| **notification\_log** | id, user\_id, type, sent\_at, opened\_at, device |
| **notification\_settings** | user\_id, master\_on, per\_type flags, quiet\_start, quiet\_end, private\_mode |
| **device\_tokens** | user\_id, platform, token, last\_seen\_at |
| **safety\_blocks** | user\_id, reason, blocked\_until |

## **14\. Testing plan**

| ID | Test | Expected result |
| :---- | :---- | :---- |
| NT-01 | Trigger 4 notifications in one day | Only top 2 pushed |
| NT-02 | Write before reminder time | No reminder |
| NT-03 | Crisis entry, then reach milestone | No celebration for 48 hours |
| NT-04 | Private mode on | Generic text only |
| NT-05 | Quiet hours | Nothing sent except user-set reminder |
| NT-06 | Retry a failed send | Delivered once only |
| NT-07 | Two devices | One push per device, cleared on both when read |
| NT-08 | Permission denied | Messages appear in-app |
| NT-09 | Daylight saving change | Reminder at same local time |
| NT-10 | Each deep link | Opens the right screen |
| NT-11 | Turn off one type | That type never sent |
| NT-12 | Sorin and nudge overlap | Only one is shown |

## **15\. Acceptance criteria**

> * No user receives more than 2 pushes in a day.  
> * Priority, quiet hours, privacy and safety rules work in all tests.  
> * No duplicate notifications.  
> * Every type can be switched off.  
> * All deep links work on web, desktop and mobile.

## **16\. Success metrics**

| Metric | Target |
| :---- | :---- |
| Notification open rate | 30% or more |
| Reminder to entry conversion | 25% or more |
| Users turning all notifications off | Below 10% |
| Duplicate sends | 0 |

