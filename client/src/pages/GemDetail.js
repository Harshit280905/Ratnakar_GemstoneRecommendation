import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function GemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [gem, setGem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/gemstones/${id}`)
      .then((res) => setGem(res.data))
      .catch(() => navigate("/catalog"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: 48, animation: "float 2s ease-in-out infinite" }}>💎</div>
    </div>
  );

  if (!gem) return null;

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>

        {/* Back */}
        <Link to="/catalog" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          color: "var(--text-secondary)", textDecoration: "none",
          fontSize: "0.85rem", marginBottom: 40,
          transition: "color 0.15s",
        }}
          onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"}
          onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}
        >
          ← Back to catalog
        </Link>

        {/* Hero */}
        <div style={{
          borderRadius: "var(--radius-xl)",
          background: `linear-gradient(135deg, ${gem.gradient[0]}20, ${gem.gradient[1]}10)`,
          border: `1px solid ${gem.color}35`,
          padding: "48px",
          marginBottom: 32,
          textAlign: "center",
        }}>
          <div style={{
            width: 140, height: 140,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 30%, ${gem.gradient[0]}, ${gem.gradient[1]})`,
            boxShadow: `0 20px 80px ${gem.color}60, inset 0 -8px 16px rgba(0,0,0,0.4), inset 0 8px 16px rgba(255,255,255,0.25)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 56,
            animation: "float 4s ease-in-out infinite",
            margin: "0 auto 28px",
          }}>
            {gem.emoji}
          </div>

          <div style={{
            fontSize: "0.75rem", color: gem.color,
            fontFamily: "var(--font-mono)", letterSpacing: "0.12em",
            marginBottom: 12, textTransform: "uppercase",
          }}>
            {gem.rarity} Stone
          </div>

          <h1 style={{
            fontFamily: "var(--font-display)", fontWeight: 300,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            marginBottom: 8,
          }}>{gem.name}</h1>

          <div style={{
            fontSize: "1rem", color: "var(--text-secondary)",
            fontFamily: "var(--font-display)", fontStyle: "italic",
            marginBottom: 24,
          }}>{gem.sanskrit}</div>

          <p style={{
            fontSize: "1rem", color: "var(--text-secondary)",
            lineHeight: 1.8, maxWidth: 560, margin: "0 auto",
          }}>{gem.description}</p>
        </div>

        {/* Stats grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 16,
          marginBottom: 32,
        }}>
          {[
            { label: "Planet", value: gem.planet },
            { label: "Element", value: gem.element },
            { label: "Chakra", value: gem.chakra },
            { label: "Wear Day", value: gem.wearDay },
            { label: "Set in", value: gem.metal },
            { label: "Finger", value: gem.finger },
            { label: "Min Weight", value: `${gem.minWeight} Ratti` },
            { label: "Origin", value: gem.origin.join(", ") },
          ].map((item) => (
            <div key={item.label} style={{
              padding: "16px 20px",
              borderRadius: "var(--radius-md)",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
            }}>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.1em", marginBottom: 6 }}>
                {item.label.toUpperCase()}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Compatible Zodiac */}
        <div style={{
          padding: "24px",
          borderRadius: "var(--radius-lg)",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--border)",
          marginBottom: 24,
        }}>
          <h3 style={{
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "1.2rem", marginBottom: 16,
          }}>Compatible Zodiac Signs</h3>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {gem.zodiac.map((sign) => (
              <span key={sign} style={{
                padding: "6px 16px",
                borderRadius: 20,
                background: `${gem.color}18`,
                border: `1px solid ${gem.color}35`,
                color: gem.color,
                fontSize: "0.875rem",
              }}>{sign}</span>
            ))}
          </div>
        </div>

        {/* Healing properties */}
        <div style={{
          padding: "24px",
          borderRadius: "var(--radius-lg)",
          background: `${gem.color}08`,
          border: `1px solid ${gem.color}25`,
          marginBottom: 24,
        }}>
          <h3 style={{
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "1.2rem", marginBottom: 12,
          }}>Healing Properties</h3>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{gem.healingProps}</p>
        </div>

        {/* Price range */}
        <div style={{
          padding: "24px",
          borderRadius: "var(--radius-lg)",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--border)",
          marginBottom: 24,
        }}>
          <h3 style={{
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "1.2rem", marginBottom: 20,
          }}>Price Guide (INR)</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { tier: "Entry", price: gem.priceRange.low, note: "Low quality, untreated" },
              { tier: "Quality", price: gem.priceRange.mid, note: "Good clarity & color" },
              { tier: "Premium", price: gem.priceRange.high, note: "Certified, collector" },
            ].map((p) => (
              <div key={p.tier} style={{
                textAlign: "center",
                padding: "16px",
                borderRadius: "var(--radius-sm)",
                background: "rgba(201,168,76,0.05)",
                border: "1px solid rgba(201,168,76,0.15)",
              }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 8 }}>{p.tier}</div>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--gold)", fontSize: "1.1rem", marginBottom: 4,
                }}>₹{p.price.toLocaleString()}</div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{p.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Care */}
        <div style={{
          padding: "24px",
          borderRadius: "var(--radius-lg)",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid var(--border)",
          marginBottom: 40,
        }}>
          <h3 style={{
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "1.2rem", marginBottom: 12,
          }}>Care Instructions</h3>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{gem.careInstructions}</p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <Link to="/quiz" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 40px" }}>
            Get a Personal Reading ✦
          </Link>
        </div>
      </div>
    </div>
  );
}
