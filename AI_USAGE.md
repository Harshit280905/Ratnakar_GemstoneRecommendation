# AI_USAGE.md — AI Tool Usage Declaration

## Project: Ratnakar — Vedic Gemstone Recommendation App

---

## Tools Used

**Claude Sonnet 4.6**
Used as a coding assistant throughout the project, similar to how a developer would use GitHub Copilot or pair-program with a senior dev.

---

## How I Used AI

### Scaffolding & Boilerplate
I asked Claude to generate the initial folder structure and Express/React boilerplate so I could skip setup and focus on the actual product decisions. I reviewed every file before using it.

### Gemstone Data
I provided the requirements — what fields each stone needed, which planets map to which stones, the Navaratna system. Claude helped format the data into structured JS objects. I verified the Vedic information for accuracy.

### Component Code
For repetitive UI components (GemCard, StarField, Navbar), I described what I wanted and used Claude's output as a starting point — then edited layout, spacing, and behavior to match my vision.

### Debugging
When I hit the `EADDRINUSE` port conflict on Mac, I diagnosed it myself (AirPlay uses 5000) and asked Claude which two files needed changing.

---

## What I Decided Myself

These were my calls — not AI's:

- **The project itself** — chose Gemstone Recommendation App over CRM or Recording Manager
- **App name "Ratnakar"** — researched Sanskrit names, picked this one
- **The 5-step quiz structure** — decided what questions matter and in what order
- **Design direction** — dark cosmic aesthetic, the Cormorant Garamond + Inter font pairing, gold accent on deep void black
- **Scoring model vs rule-based** — chose a weighted scoring algorithm so multiple stones compete and rank, rather than hardcoded if/else rules
- **Which signals to weight** — zodiac match gets 40pts, each intention match 15pts, etc. — these numbers reflect my understanding of how Vedic gemology actually works
- **No auth for this scope** — conscious decision to keep the 48-hour build focused
- **Static data vs DB** — chose in-memory for dev speed, documented the production path

---

## My Honest Take

AI made me probably 3x faster on this project. It's genuinely useful for boilerplate, data formatting, and first drafts of components. But every file went through my hands — I read it, understood it, and often changed it. The product decisions, the design choices, and the architecture are mine. Claude wrote code the same way a Stack Overflow answer or a documentation example writes code — it's a tool, not the engineer.

---
