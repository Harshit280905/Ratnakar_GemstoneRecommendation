# PROJECT_NOTES.md

## Ratnakar — Gemstone Recommendation App
### Tech Stack, Architecture, Assumptions & Future Improvements

---

## Tech Stack

### Frontend
| Choice | Why |
|--------|-----|
| React 18 | Industry standard, component model fits the card-heavy UI |
| React Router v6 | Client-side routing for SPA feel |
| Axios | Cleaner than fetch, easy interceptors for future auth |
| react-hot-toast | Lightweight, styled toasts without heavy UI library |
| date-fns | Lightweight date formatting for history timestamps |
| Google Fonts | Cormorant Garamond + Inter — distinctive display/body pairing |
| Pure CSS | Avoided Tailwind/CSS-in-JS to keep bundle light and maintain full design control |

### Backend
| Choice | Why |
|--------|-----|
| Express.js | Minimal overhead, fast to set up, perfect for a REST API at this scale |
| In-memory store | Appropriate for 48-hour scope; no DB setup friction |
| uuid | For generating stable reading IDs |
| cors | Explicit CORS config for dev (localhost:3000 → 5000) |

---

## Architecture Decisions

### Why REST and not GraphQL?
GraphQL would be over-engineering for this scope. The data model is simple and the query patterns are predictable. REST is easier to demonstrate and test.

### Why React Context and not Redux?
The shared state is minimal: just `recommendations` and `quizData` passed from Quiz → Results. Redux would add 200+ lines of boilerplate for a use case that Context handles in 20 lines.

### Why CRA and not Vite?
CRA's `proxy` field in `package.json` makes API proxying zero-config in development. Vite needs a `vite.config.js` proxy setup. For a 48-hour build, CRA wins on setup speed despite slower builds.

### Why a scoring algorithm and not rules?
A simple rule-based system ("if Leo, recommend Ruby") would be brittle and produce only 1 result. A scoring model lets multiple stones compete and surfaces ranked alternatives naturally. It's also more extensible — add a new signal, add a weight.

### Gemstone data as static module vs database?
At 12 stones, a database would be premature. A static JS module is fast, zero-latency, easily modified, and version-controlled. In production with hundreds of stones and admin editing, this migrates to a DB with a seed script.

---

## Assumptions Made

1. **No auth scope** — For the 48-hour window, auth adds significant complexity (JWT, refresh tokens, protected routes) without demonstrating new engineering judgment. The architecture is auth-ready: readings have an `id`, the API is stateless, and adding a `userId` field is trivial.

2. **INR pricing** — Gemstone market in India is the most relevant market for Vedic astrology. Prices are approximate market rates, not live data.

3. **Simplified zodiac detection** — Full Vedic astrology requires birth time and location to compute the Lagna (ascendant) and planetary positions. For this app, sun sign from birthdate is used. A production system would integrate a Jyotish library or API (like AstroSeek).

4. **12 stones covers the demo** — The Navaratna system has 9 primary stones (one per planet). Added 3 popular alternatives (Amethyst, Moonstone, Rose Quartz) to fill out the catalog and demonstrate filtering. A real catalog would have 50-200 varieties per stone.

5. **In-memory history** — Server restart clears history. This is noted in the UI and README. MongoDB Atlas or PostgreSQL would be used in production.

---

## Data Model

### Gemstone
```javascript
{
  id: String,           // URL-safe identifier
  name: String,
  sanskrit: String,     // Vedic name
  planet: String,       // Ruling planet
  zodiac: [String],     // Compatible signs
  element: String,      // Fire/Water/Earth/Air/Ether
  chakra: String,       // Associated chakra
  color: String,        // Hex — used for UI theming
  gradient: [String],   // Two-stop gradient for orb
  intentions: [String], // Energy tags
  healingProps: String,
  wearDay: String,
  metal: String,
  finger: String,
  minWeight: Number,    // Minimum ratti (Vedic weight unit)
  priceRange: { low, mid, high },
  rarity: String,
  origin: [String],
  description: String,
  careInstructions: String,
  emoji: String,
}
```

### Reading (saved)
```javascript
{
  id: String,           // UUID
  primary: Gemstone,
  alternatives: [Gemstone],
  zodiac: String,
  profile: { zodiac, intentions, budget, experience, concern },
  name: String,
  savedAt: ISO8601 string,
}
```

---

## Future Improvements (Prioritized)

### High Priority
1. **User authentication** — JWT-based auth, readings tied to user accounts
2. **Database persistence** — MongoDB (flexible schema for stone metadata) or PostgreSQL
3. **Full Vedic chart** — Birth time + location → compute Lagna, Moon sign, planetary positions

### Medium Priority
4. **Gemstone comparison** — Side-by-side comparison of 2–3 stones
5. **Gemologist consultation booking** — Calendar integration, consultation form
6. **Email reading delivery** — Resend/SendGrid to email results as a PDF report

### Nice to Have
7. **Admin panel** — CRUD for gemstone catalog
8. **Multilingual** — Hindi UI (large target audience)
9. **Planetary transit alerts** — "Saturn is transiting your sign — time to wear Blue Sapphire"
10. **Marketplace integration** — Link to verified sellers on Gem Bazaar or Gemhub

---

