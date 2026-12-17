# App Store Connect: Trivia Quest 1.0.0

Copy-ready text and questionnaire answers for the first iOS submission.
Character limits are Apple's; the counts in brackets were checked when this was written.

---

## App information

| Field | Value |
|---|---|
| Name [30] | Trivia Quest |
| Subtitle [30] | Daily trivia, ranked play [25] |
| Primary category | Games |
| Games subcategories | Trivia, Educational |
| Secondary category | Education (optional; leave blank if unsure) |
| Content rights | Does not contain, show, or access third-party content |
| Support URL | https://mikesomes.github.io/trivia-quest/support.html |
| Privacy Policy URL | https://mikesomes.github.io/trivia-quest/privacy.html |
| Marketing URL | (leave blank) |
| Copyright | © 2026 Mike Somers |

## Promotional text [170]

A new Daily Challenge every day. Ten questions, one shot, and a streak to protect. How long can you keep it going?

## Description [4000]

Test what you know across 10,000+ questions, then climb the leaderboards.

THREE WAYS TO PLAY
• Classic: 10 questions, 3 lives. Answer fast for bonus XP and keep your streak alive.
• Blitz: one clock, unlimited questions. How many can you get right before time runs out?
• Survival: one life, and the questions get harder as you go.

DAILY CHALLENGE
A fresh set of questions every day, the same for every player. Come back daily to build your streak.

NINE CATEGORIES
General Knowledge, History, Science, Geography, Sports, Movies & TV, Music, Video Games and Famous Quotes.

LEVEL UP
• Earn XP and coins every round
• Unlock achievements from common to legendary
• Power-ups: extra lives, hammers that knock out two wrong answers, shields that block a mistake, and XP boosters
• Daily and weekly challenges for bonus rewards

COMPETE
Weekly and all-time leaderboards for every mode. See where you rank and who's just ahead of you.

NO SIGN-UP
Jump straight in: no email, no password. Your progress is saved automatically.

Spot a question that looks wrong? Flag it in-game and we'll review it.

## Keywords [100]

quiz,general knowledge,brain,daily challenge,leaderboard,history,science,geography,music,puzzle,iq

(98 characters. Don't repeat words already in the name or subtitle; Apple indexes those separately.)

## What's New (1.0.0)

First release.

---

## App Review information

**Sign-in required:** No. Uncheck "Sign-in required"; an anonymous account is created automatically on first launch.

**Notes for the reviewer:**

> Trivia Quest needs no login. An anonymous account is created on first launch and the player picks a display name during onboarding.
>
> Account deletion: Profile tab → gear icon (Settings) → Delete Account. It permanently deletes the account and all gameplay data on our server, then starts the app over as a new anonymous player.
>
> User-generated content: the only user-generated content is the display name shown on leaderboards. Names are filtered server-side for offensive and impersonating terms. Players can report a name through the support page (https://mikesomes.github.io/trivia-quest/support.html). There is no chat or messaging.
>
> The coin shop uses in-game coins earned through play only. There are no in-app purchases.

**Contact:** your name, phone and email (required by Apple; not shown publicly).

---

## App Privacy ("nutrition label")

**Do you or your third-party partners collect data from this app?** Yes.

Every type below is collected, **linked to the user** (tied to the anonymous account ID), and **not used for tracking**. Declaring "linked" is the safe answer: Apple counts a pseudonymous account ID as linking.

| Data type (Apple's category) | Source | Purposes |
|---|---|---|
| Identifiers → User ID | Supabase anonymous account | App Functionality, Analytics |
| User Content → Other User Content | Display name on leaderboards | App Functionality |
| Usage Data → Product Interaction | PostHog: rounds started/completed, answers, questions shown or flagged | Analytics |
| User Content → Gameplay Content | Scores, XP, rounds stored by the backend | App Functionality |
| Diagnostics → Crash Data | Sentry | App Functionality |
| Diagnostics → Performance Data | Sentry | App Functionality |

**Tracking:** No. There's no IDFA, no ad SDKs, and no data sharing with data brokers, so no App Tracking Transparency prompt is needed.

Not collected: contact info, location, contacts, health, financial info, browsing history, search history, purchases, sensitive info.

---

## Age rating questionnaire

Answer **None / No** to every content question:
- Violence (cartoon, realistic, graphic)
- Sexual content and nudity
- Profanity or crude humor
- Alcohol, tobacco or drug references
- Mature or suggestive themes
- Horror or fear themes
- Medical or treatment information
- Simulated gambling and contests
- Unrestricted web access

Capabilities:
- User-generated content: **Yes**, limited to display names, filtered and reportable.
- Messaging or chat: **No**.
- Advertising: **No**.
- Parental controls: **No**.
- Age assurance: **No**.

Expect a 9+ or 13+ rating once user-generated content is declared. Either is consistent with the privacy policy's "not directed to children under 13". Do **not** opt into the Kids category.

---

## Pricing and availability

- Price: Free
- Availability: all territories (or start with your home market)
- Distribution: App Store, iPhone only (`supportsTablet: false`)

## Encryption

`ITSAppUsesNonExemptEncryption = false` is already set in `app.json`, so there's no export-compliance prompt per build.

---

## Screenshots

Required set: **6.9" iPhone**, 1320 × 2868 portrait, 3–10 images. Apple scales these down for smaller iPhones.
Captured from the iPhone 17 Pro Max simulator into `store/screenshots/` (alpha channel removed, as App Store Connect requires). Upload in this order:

1. `01-gameplay.png`: a correct answer revealed, +25 XP and the streak building
2. `02-results.png`: round results with level-up, XP breakdown and achievements unlocked
3. `03-categories.png`: the nine categories
4. `04-home.png`: home with the Daily Challenge and the three modes
5. `05-profile.png`: player profile and stats
6. `06-shop.png`: power-up shop

The leaderboard is left out for now: production only has development accounts on it. Add a leaderboard shot after launch, once real players fill it.
