# Sanad — live demo

**A multilingual, consent-based caseworker agent for migrant workers.** A voice note in the language you think in; Sanad identifies the problem, quotes the official rule with its source and date, drafts the form, asks for consent, files it, books the appointment, follows up — and hands over to a human when a case needs one.

**Open the demo:** <https://fathimajafir.github.io/sanad-demo/>

No install, no sign-up, no API key. Works in any modern browser.

| Intake: Malayalam voice note, English gloss | Consent: per-purpose, employer contact locked off | Caseworker view: risk, deadline, timeline, sources |
|---|---|---|
| ![Intake](docs/screenshots/01-intake.png) | ![Consent](docs/screenshots/02-consent.png) | ![Caseworker view](docs/screenshots/03-caseworker.png) |

## What this is, precisely

This repository holds the **published build** of a scripted prototype — the flow you see is a timeline, not a live model call. What is genuinely enforced in the code:

- a case state machine with exactly one next action per case;
- per-purpose consent (storage, employer contact, human sharing) that gates every later step;
- an approval gate before anything is filed, and no send function anywhere in the code;
- source cards that carry rule id, version, effective date and check date;
- a handoff packet and a caseworker view built from the same case file the user sees.

What is simulated: speech-to-text, the language model, the rule knowledge base (illustrative demo data, labelled as such in the UI), form submission, appointments, maps and reminders. Nothing here is legal advice.

The source repository is private. Access can be given to judges on request.

## The three cases

Switch **Scenario** in the toolbar — same loop, different rules, forms and handoffs:

1. **Unpaid wages** (Malayalam) → MOHRE Wage Protection System → legal aid.
2. **Medical bill** (Malayalam) → insurer explanation → DHA complaints.
3. **Scam / extortion call** (Malayalam) → safety plan → Dubai Police eCrime.

## Controls

**Play / Pause / Replay** runs a scenario · **Next** skips the current pause or takes the primary action at a gate · **1× / 2×** speed · **Scenario** switches case · **Reset** clears the case · **മലയാളം / + EN / EN** language mode · **Case file** opens the caseworker view.

Useful URLs: `?s=medical`, `?s=scam`, `?lang=en`, `?lang=ml`, `#manual` (no autoplay), `#auto` (hands-free run).

## Design decisions

1. **Malayalam first, English as a gloss** — English is for judges and caseworkers, never instead of the user's language.
2. **No source, no answer** — a rule without a source, version and check date may not appear.
3. **Consent is a card, not a settings checkbox** — and employer contact is off and locked in wage cases, because retaliation is the real risk.
4. **Nothing is sent without approval.**
5. **The agent says what it is not** — not a lawyer, not an authority.
6. **The case file is the product** — the chat is one view of it, the caseworker panel is the other.
7. **Follow-up is a feature, not a notification** — the last beat asks whether the outcome actually happened.
