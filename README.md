# 💎 Ratnakar — Vedic Gemstone Recommendation App

> *"Every soul has a stone written in the stars"*

A full-stack web application that recommends gemstones based on Vedic astrology (Jyotish), user intentions, and budget — built as a 48-hour assignment submission.

---

## 🌟 Features

- **Multi-step Quiz** — Birth date/zodiac → intentions → primary concern → experience → budget
- **Smart Recommendation Engine** — Scoring algorithm weighing zodiac alignment, planetary rulers, intention matching, and budget
- **Gemstone Catalog** — 12 stones with rich metadata: planet, chakra, healing properties, price guide, care instructions, wear instructions
- **Full Detail Pages** — Deep-dive on each stone including origin, compatible zodiac, and price tiers
- **Reading History** — Save and revisit past recommendations (in-memory store, swap for DB in production)
- **Responsive UI** — Works on mobile, tablet, and desktop

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Clone & install

```bash
git clone https://github.com/Harshit280905/Ratnakar_GemstoneRecommendation
cd GEMSTONE-APP

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure environment

```bash
# In /server, copy the example env
cp .env.example .env
```

### 3. Start development servers

```bash
# Terminal 1 — Start backend (port 5000)
cd server && npm run dev

# Terminal 2 — Start frontend (port 3000)
cd client && npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/recommend` | Get gemstone recommendations |
| `GET` | `/api/gemstones` | List all gemstones (filterable) |
| `GET` | `/api/gemstones/:id` | Get single gemstone |
| `POST` | `/api/readings` | Save a reading |
| `GET` | `/api/readings` | List saved readings |
| `DELETE` | `/api/readings/:id` | Delete a reading |
| `GET` | `/api/health` | Health check |

### POST /api/recommend

```json
{
  "birthDate": "1995-08-15",
  "zodiac": "Leo",
  "intentions": ["love", "confidence", "prosperity"],
  "budget": 15000,
  "experience": "beginner",
  "concern": "career"
}
```

---

## 🧠 Recommendation Algorithm

The engine scores each of the 12 gemstones against the user profile:

| Signal | Weight |
|--------|--------|
| Zodiac match | +40 pts |
| Intention match | +15 pts each |
| Budget compatibility | +10–15 pts |
| Experience level match | +8 pts |
| Concern matching | +10 pts each |

Returns top 4 scored stones. Primary = highest score. Alternatives = next 3.

---

## 🔮 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Axios, Framer Motion, react-hot-toast |
| Backend | Node.js, Express.js |
| Styling | Pure CSS (no framework) with CSS Custom Properties |
| State | React Context API |
| Storage | In-memory (server) + Context (client) |
| Data | Static JS module (12 gemstones, rich metadata) |

---

## 📋 Assumptions

1. **No database required** for this scope — in-memory store resets on server restart. Production version would use MongoDB or PostgreSQL.
2. **No user authentication** — readings are stored globally (not per-user). Auth would be added with JWT in production.
3. **No real payment/e-commerce** — price guides are informational only.
4. **Zodiac auto-detection** from birthdate uses simplified date ranges (no time/place of birth for full Vedic chart).
5. **12 gemstones** cover the Navaratna (9 planetary) system plus 3 popular healing stones.

---

## 🚀 Future Improvements

- [ ] PostgreSQL/MongoDB persistence with user accounts
- [ ] JWT authentication
- [ ] Full Vedic birth chart calculation (time + location of birth)
- [ ] Gemologist consultation booking flow
- [ ] Gemstone comparison tool
- [ ] Admin dashboard to manage stone catalog
- [ ] Email sending of reading results
- [ ] Integration with gemstone marketplace APIs
- [ ] Multilingual support (Hindi, Tamil, etc.)
- [ ] Planetary transit notifications

---

## 📁 Project Notes

See `PROJECT_NOTES.md` for detailed architecture decisions and tradeoffs.

## 🤖 AI Usage

See `AI_USAGE.md` for full declaration of AI tool usage during development.

---
