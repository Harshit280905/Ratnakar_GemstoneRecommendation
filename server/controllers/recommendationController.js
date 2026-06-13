const gemstones = require("../data/gemstones");

const ZODIAC_DATES = {
  Aries: { start: [3, 21], end: [4, 19] },
  Taurus: { start: [4, 20], end: [5, 20] },
  Gemini: { start: [5, 21], end: [6, 20] },
  Cancer: { start: [6, 21], end: [7, 22] },
  Leo: { start: [7, 23], end: [8, 22] },
  Virgo: { start: [8, 23], end: [9, 22] },
  Libra: { start: [9, 23], end: [10, 22] },
  Scorpio: { start: [10, 23], end: [11, 21] },
  Sagittarius: { start: [11, 22], end: [12, 21] },
  Capricorn: { start: [12, 22], end: [1, 19] },
  Aquarius: { start: [1, 20], end: [2, 18] },
  Pisces: { start: [2, 19], end: [3, 20] },
};

function getZodiacFromDate(birthDate) {
  const date = new Date(birthDate);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (const [sign, range] of Object.entries(ZODIAC_DATES)) {
    const [sm, sd] = range.start;
    const [em, ed] = range.end;
    if (
      (month === sm && day >= sd) ||
      (month === em && day <= ed) ||
      (sm > em && (month === sm || month === em))
    ) {
      // Handle Capricorn wrap-around
      if (sign === "Capricorn") {
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return sign;
        continue;
      }
      return sign;
    }
  }
  return "Aries";
}

function scoreGemstone(gem, userProfile) {
  let score = 0;
  const reasons = [];

  // Zodiac match (highest weight)
  if (gem.zodiac.includes(userProfile.zodiac)) {
    score += 40;
    reasons.push(`Directly aligned with your ${userProfile.zodiac} sign`);
  }

  // Intention match
  const intentionMatches = userProfile.intentions.filter((intent) =>
    gem.intentions.includes(intent)
  );
  if (intentionMatches.length > 0) {
    score += intentionMatches.length * 15;
    const intentLabels = intentionMatches.map((i) => i.replace(/-/g, " "));
    reasons.push(`Supports your goal of ${intentLabels.join(", ")}`);
  }

  // Budget compatibility
  const budget = userProfile.budget;
  if (budget >= gem.priceRange.low) {
    score += 10;
    if (budget >= gem.priceRange.mid) {
      score += 5;
      reasons.push("Well within your budget for a quality stone");
    } else {
      reasons.push("Accessible entry-level stones available in your budget");
    }
  } else {
    score -= 20;
  }

  // Experience level
  if (userProfile.experience === "beginner" && gem.rarity === "Common") {
    score += 8;
    reasons.push("Great starting stone for beginners");
  } else if (userProfile.experience === "advanced" && gem.rarity === "Precious") {
    score += 8;
    reasons.push("A powerful stone for seasoned practitioners");
  }

  // Concern matching
  if (userProfile.concern) {
    const concernMap = {
      career: ["career", "success", "focus", "discipline"],
      health: ["vitality", "healing", "energy"],
      love: ["love", "relationships", "emotional-healing", "compassion"],
      wealth: ["prosperity", "luck", "success"],
      mental: ["clarity", "calm", "meditation", "focus"],
      spiritual: ["spiritual-growth", "intuition", "wisdom"],
    };
    const concernIntentions = concernMap[userProfile.concern] || [];
    const concernMatches = concernIntentions.filter((c) => gem.intentions.includes(c));
    if (concernMatches.length > 0) {
      score += concernMatches.length * 10;
      reasons.push(`Specifically addresses your ${userProfile.concern} concerns`);
    }
  }

  return { score, reasons };
}

const getRecommendations = (req, res) => {
  try {
    const { birthDate, zodiac, intentions = [], budget, experience, concern } = req.body;

    if (!budget || !intentions.length) {
      return res.status(400).json({ error: "Budget and at least one intention are required." });
    }

    // Derive zodiac from birthdate if not provided
    let finalZodiac = zodiac;
    if (!finalZodiac && birthDate) {
      finalZodiac = getZodiacFromDate(birthDate);
    }
    if (!finalZodiac) finalZodiac = "Aries";

    const userProfile = {
      zodiac: finalZodiac,
      intentions,
      budget: parseInt(budget),
      experience: experience || "beginner",
      concern,
    };

    const scored = gemstones.map((gem) => {
      const { score, reasons } = scoreGemstone(gem, userProfile);
      return { ...gem, score, matchReasons: reasons };
    });

    const sorted = scored
      .filter((g) => g.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    const primary = sorted[0];
    const alternatives = sorted.slice(1);

    res.json({
      zodiac: finalZodiac,
      primary,
      alternatives,
      totalMatched: sorted.length,
      profile: userProfile,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Recommendation engine failed." });
  }
};

const getAllGemstones = (req, res) => {
  const { planet, intention, rarity } = req.query;
  let results = [...gemstones];

  if (planet) results = results.filter((g) => g.planet.toLowerCase().includes(planet.toLowerCase()));
  if (intention) results = results.filter((g) => g.intentions.includes(intention));
  if (rarity) results = results.filter((g) => g.rarity === rarity);

  res.json(results);
};

const getGemstoneById = (req, res) => {
  const gem = gemstones.find((g) => g.id === req.params.id);
  if (!gem) return res.status(404).json({ error: "Gemstone not found." });
  res.json(gem);
};

module.exports = { getRecommendations, getAllGemstones, getGemstoneById, getZodiacFromDate };
