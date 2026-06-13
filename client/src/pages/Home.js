import React from "react";
import { Link } from "react-router-dom";

const PLANETS = [
  { name: "Sun", emoji: "☀️", gem: "Ruby", color: "#E0115F" },
  { name: "Moon", emoji: "🌙", gem: "Pearl", color: "#B0C4DE" },
  { name: "Mercury", emoji: "☿", gem: "Emerald", color: "#50C878" },
  { name: "Venus", emoji: "♀", gem: "Diamond", color: "#E8E0D0" },
  { name: "Mars", emoji: "♂", gem: "Red Coral", color: "#FF4500" },
  { name: "Jupiter", emoji: "♃", gem: "Yellow Sapphire", color: "#FFD700" },
  { name: "Saturn", emoji: "♄", gem: "Blue Sapphire", color: "#0F52BA" },
  { name: "Rahu", emoji: "☊", gem: "Hessonite", color: "#CC5500" },
  { name: "Ketu", emoji: "☋", gem: "Cat's Eye", color: "#C5A028" },
];

const FEATURES = [
  {
    icon: "✦",
    title: "Vedic Intelligence",
    desc: "Our recommendation engine maps your birth chart to traditional Jyotish gemology, not generic crystal lore.",
  },
  {
    icon: "◈",
    title: "Intention Matching",
    desc: "Whether you seek love, career growth, or spiritual awakening — we surface stones that serve your real goals.",
  },
  {
    icon: "⬡",
    title: "Budget Aware",
    desc: "From accessible semi-precious options to rare investment-grade stones — sorted to what you can actually buy.",
  },
];

export default function Home() {
  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px 60px",
        position: "relative",
      }}>
        {/* Orb */}
        <div style={{
          width: 180, height: 180,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #9B5DE5, #4A90E2 50%, #0D0A1A)",
          boxShadow: "0 0 80px rgba(155,93,229,0.4), 0 0 160px rgba(155,93,229,0.15), inset 0 -10px 20px rgba(0,0,0,0.4), inset 0 10px 20px rgba(255,255,255,0.15)",
          marginBottom: 48,
          animation: "float 5s ease-in-out infinite",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 64,
        }}>
          💎
        </div>

        <div style={{
          fontSize: "0.75rem",
          letterSpacing: "0.25em",
          color: "var(--gold)",
          fontFamily: "var(--font-mono)",
          textTransform: "uppercase",
          marginBottom: 20,
        }}>
          Vedic Gemology • Powered by Jyotish
        </div>

        <h1 style={{
          fontFamily: "var(--font-display)",
          fontWeight: 300,
          marginBottom: 24,
          maxWidth: 700,
        }}>
          Every soul has a stone{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold)" }}>written in the stars</em>
        </h1>

        <p style={{
          fontSize: "1.1rem",
          color: "var(--text-secondary)",
          maxWidth: 520,
          lineHeight: 1.7,
          marginBottom: 48,
        }}>
          Ratnakar matches your zodiac, intentions, and energy to the gemstones that will actually change your life — using 3,000 years of Vedic wisdom.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/quiz" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 36px" }}>
            Discover My Stone ✦
          </Link>
          <Link to="/catalog" className="btn btn-ghost" style={{ fontSize: "1rem", padding: "14px 36px" }}>
            Browse All Gems
          </Link>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 40,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          color: "var(--text-muted)", fontSize: "0.75rem",
          animation: "float 2s ease-in-out infinite",
        }}>
          <span>scroll</span>
          <span>↓</span>
        </div>
      </section>

      {/* Planet-Gem grid */}
      <section style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            fontSize: "0.75rem", letterSpacing: "0.2em",
            color: "var(--gold)", fontFamily: "var(--font-mono)",
            textTransform: "uppercase", marginBottom: 12,
          }}>The Navaratna System</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}>
            Nine planets, nine sacred stones
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
          gap: 16,
        }}>
          {PLANETS.map((p) => (
            <div key={p.name} style={{
              padding: "20px 12px",
              borderRadius: "var(--radius-md)",
              background: `${p.color}10`,
              border: `1px solid ${p.color}25`,
              textAlign: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${p.color}20`;
                e.currentTarget.style.borderColor = `${p.color}50`;
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${p.color}10`;
                e.currentTarget.style.borderColor = `${p.color}25`;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{p.emoji}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: "0.7rem", color: p.color, fontFamily: "var(--font-mono)" }}>{p.gem}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 24,
        }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{
              padding: "32px",
              borderRadius: "var(--radius-lg)",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
            }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: "var(--radius-sm)",
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--gold)", fontSize: 18,
                marginBottom: 20,
              }}>{f.icon}</div>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400, fontSize: "1.25rem",
                marginBottom: 12,
              }}>{f.title}</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 24px",
        textAlign: "center",
      }}>
        <div style={{
          maxWidth: 600,
          margin: "0 auto",
          padding: "60px 40px",
          borderRadius: "var(--radius-xl)",
          background: "linear-gradient(135deg, rgba(155,93,229,0.1), rgba(74,144,226,0.08))",
          border: "1px solid rgba(155,93,229,0.2)",
        }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 16 }}>
            Ready to find your stone?
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 32, lineHeight: 1.6 }}>
            Takes 2 minutes. Tell us your birth details and what you're seeking — we'll do the rest.
          </p>
          <Link to="/quiz" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 40px" }}>
            Begin the Reading ✦
          </Link>
        </div>
      </section>
    </div>
  );
}
