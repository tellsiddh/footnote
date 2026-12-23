# App Store listing: Footnote Stories 1.0

Copy each field into App Store Connect → Footnote Stories → iOS App 1.0. Character limits are checked by `node mobile/appstore/check.js`.

## App Information

| Field | Value |
| --- | --- |
| Name | Footnote Stories |
| Subtitle | Stories behind everyday things |
| Primary category | Education |
| Secondary category | Entertainment |
| Content rights | Does not contain, show or access third-party content |
| Age rating | 4+ (answer "None" or "No" to every question, see below) |

## Pricing and Availability

Free, all countries.

## Version 1.0

**Promotional text**

```
A short, true story behind something you see every day. Guess the answer, tap the pictures to see how it works, and keep your reading streak going.
```

**Description**

```
Why does your pen cap have a hole in it? Why is the save button still a floppy disk? What does YKK on your zip stand for?

Footnote tells the short, true stories behind the details you pass every day. Each one takes about a minute to read.

GUESS FIRST
Every story starts as a quick question with three answers. Take a guess, then find out what really happened.

TAP TO SEE HOW IT WORKS
Every story has a playful picture to poke and a little step-by-step diagram that shows the idea in motion: hooks catching loops, a Slinky walking down a step, Morse code stretching into a barcode.

KEEP YOUR STREAK
Read one story a day and watch your streak grow. The feed only shows stories you haven't read yet, and Browse ticks off the ones you have.

TRUE AND SOURCED
Every story is checked against reliable sources, with notes and links at the end so you can dig deeper. Where history is fuzzy, we say so.

NO ACCOUNT NEEDED
There's no sign-up. Your likes, answers and streak live on your phone, and you can sync them with another device using a one-time code. You can erase your data at any time.

New stories arrive in the app as they're written. Have an idea for one? Tap "Suggest a story" and send it in.
```

**Keywords**

```
trivia,history,facts,quiz,origins,inventions,design,curious,learn,daily,science,words,etymology,why
```

| Field | Value |
| --- | --- |
| Support URL | https://footnote.tellsiddh.com/ |
| Marketing URL | https://footnote.tellsiddh.com/ |
| Privacy policy URL (App Privacy) | https://footnote.tellsiddh.com/privacy/ |
| Copyright | 2026 Siddharth Jain |
| Version release | Manually release this version (recommended for a first release) |

**Screenshots (iPhone 6.9")**: upload `screenshots/01-feed.png` to `05-sync.png` in order. Apple scales them for smaller iPhones. The app is iPhone-only, so no iPad screenshots are needed.

## Age rating answers

Answer **None** to every frequency question (violence, sexual content, profanity, horror, drugs, alcohol, gambling, medical, mature themes) and **No** to every yes/no question:

- Unrestricted web access: **No** (source links open in Safari, outside the app)
- User-generated content shared with other users: **No** (suggestions are private and only the developer reads them)
- Messaging, chat, gambling, contests, loot boxes, in-app purchases: **No**
- Made for kids: **No** (general audience)

## App Review Information

**Sign-in required:** No

**Notes**

```
No account or sign-in is needed. The app works offline with the stories it ships with and downloads new stories from https://footnote.tellsiddh.com when online.

How to try it:
- Feed (default): swipe up through stories. Each card asks a question; tap an answer, then "Read the story" to open it. Tap the picture inside a story to step through its diagram.
- Browse: every story, with topic filters and a "Read" filter.
- Circular arrows at the top: "Sync your likes". "Show a code" makes a one-time code to link another device. "Erase my data" deletes this device's data from our server.
- "Suggest a story" (footer and the end of each story) sends anonymous feedback to the developer.

Data: the app creates a random device ID stored in the Keychain and sends it with likes, quiz answers, reading days and suggestions so they can sync and count likes. No personal information, tracking or ads.
```

## App Privacy (already published)

| Data type | Purpose | Linked | Tracking |
| --- | --- | --- | --- |
| Identifiers → Device ID | App Functionality | Yes | No |
| Usage Data → Product Interaction | App Functionality | Yes | No |
| User Content → Other User Content | App Functionality | Yes | No |

## Before you press Submit

On the latest TestFlight build, check:

- [ ] Fresh install: the feed loads, a quiz answer reveals the story, "Read the story" opens it.
- [ ] A figure plays its first step on its own, and taps step through it.
- [ ] Liking a story shows a count. Answering one lights the streak flame with "Day one".
- [ ] Sync: a code from the phone links the website, and likes show on both.
- [ ] Delete and reinstall, then sync: likes come back (Keychain device ID).
- [ ] "Erase my data" clears likes and the streak.
- [ ] "Suggest a story" sends, and the note appears in the D1 `feedback` table.
- [ ] A source link opens in Safari, not inside the app.
- [ ] Airplane mode: the app still opens and stories read fine.
