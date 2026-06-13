import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext";
import GemCard from "../components/GemCard";

export default function Results() {
  const navigate = useNavigate();
  const { recommendations: data, quizData } = useApp();

  useEffect(() => {
    if (!data) navigate("/quiz");
  }, [data, navigate]);

  if (!data) return null;

  const { primary, alternatives, zodiac } = data;
  const name = quizData?.name;

  const handleSave = async () => {
    try {
      await axios.post("/api/readings", {
        ...data,
        name: quizData?.name || "Anonymous",
        quizData,
      });
      toast.success("Reading saved to history ✦");
    } catch {
      toast.error("Could not save reading.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{
            fontSize: "0.75rem", letterSpacing: "0.2em",
            color: "var(--gold)", fontFamily: "var(--font-mono)",
            textTransform: "uppercase", marginBottom: 16,
          }}>Your Reading</div>

          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 16 }}>
            {name ? `${name}, your` : "Your"} stones are revealed
          </h1>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            padding: "8px 20px",
            borderRadius: 20,
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.2)",
          }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Zodiac:</span>
            <span style={{ fontSize: "0.85rem", color: "var(--gold)", fontWeight: 500 }}>{zodiac}</span>
          </div>
        </div>

        {/* Primary Recommendation */}
        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontSize: "0.75rem", letterSpacing: "0.15em",
            color: "var(--text-muted)", fontFamily: "var(--font-mono)",
            textTransform: "uppercase", marginBottom: 20,
          }}>✦ Primary Stone</div>

          <div style={{
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            background: `linear-gradient(135deg, ${primary.gradient[0]}20, ${primary.gradient[1]}12)`,
            border: `1px solid ${primary.color}40`,
            padding: "40px",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 40,
            alignItems: "center",
          }}>
            {/* Big gem orb */}
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: 120, height: 120,
                borderRadius: "50%",
                background: `radial-gradient(circle at 35% 30%, ${primary.gradient[0]}, ${primary.gradient[1]})`,
                boxShadow: `0 12px 60px ${primary.color}60, inset 0 -6px 12px rgba(0,0,0,0.4), inset 0 6px 12px rgba(255,255,255,0.25)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 48,
                animation: "float 4s ease-in-out infinite",
                margin: "0 auto 12px",
              }}>
                {primary.emoji}
              </div>
              <div style={{
                fontSize: "0.7rem",
                color: primary.color,
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.08em",
              }}>
                Match Score: {Math.round(primary.score)}
              </div>
            </div>

            {/* Details */}
            <div>
              <h2 style={{
                fontFamily: "var(--font-display)", fontWeight: 300,
                fontSize: "2.2rem", marginBottom: 4,
              }}>{primary.name}</h2>
              <div style={{
                fontSize: "0.85rem", color: primary.color,
                fontFamily: "var(--font-mono)", letterSpacing: "0.08em",
                marginBottom: 16,
              }}>{primary.sanskrit} • Planet: {primary.planet} • {primary.chakra} Chakra</div>

              <p style={{
                fontSize: "0.95rem", color: "var(--text-secondary)",
                lineHeight: 1.7, marginBottom: 20,
              }}>{primary.description}</p>

              {/* Why it matched */}
              {primary.matchReasons?.length > 0 && (
                <div style={{
                  padding: "16px",
                  borderRadius: "var(--radius-md)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border)",
                  marginBottom: 20,
                }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 10, letterSpacing: "0.05em" }}>
                    WHY THIS STONE
                  </div>
                  {primary.matchReasons.map((r, i) => (
                    <div key={i} style={{
                      fontSize: "0.85rem", color: "var(--text-secondary)",
                      display: "flex", alignItems: "flex-start", gap: 8,
                      marginBottom: i < primary.matchReasons.length - 1 ? 6 : 0,
                    }}>
                      <span style={{ color: primary.color, flexShrink: 0, marginTop: 1 }}>✦</span>
                      {r}
                    </div>
                  ))}
                </div>
              )}

              {/* Wear instructions */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
              }}>
                {[
                  { label: "Wear Day", value: primary.wearDay },
                  { label: "Set in", value: primary.metal },
                  { label: "Finger", value: primary.finger },
                ].map((item) => (
                  <div key={item.label} style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    background: `${primary.color}12`,
                    border: `1px solid ${primary.color}25`,
                    textAlign: "center",
                  }}>
                    <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: 4, letterSpacing: "0.08em" }}>
                      {item.label.toUpperCase()}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, textAlign: "right" }}>
            <Link
              to={`/catalog/${primary.id}`}
              style={{
                fontSize: "0.85rem",
                color: primary.color,
                textDecoration: "none",
              }}
            >
              Full details about {primary.name} →
            </Link>
          </div>
        </div>

        {/* Alternative Stones */}
        {alternatives.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <div style={{
              fontSize: "0.75rem", letterSpacing: "0.15em",
              color: "var(--text-muted)", fontFamily: "var(--font-mono)",
              textTransform: "uppercase", marginBottom: 20,
            }}>Also Recommended</div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}>
              {alternatives.map((gem, i) => (
                <GemCard key={gem.id} gem={gem} rank={i + 2} showReasons />
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          justifyContent: "center",
          paddingTop: 32,
          borderTop: "1px solid var(--border)",
        }}>
          <button onClick={handleSave} className="btn btn-primary">
            Save This Reading ✦
          </button>
          <Link to="/quiz" className="btn btn-ghost">
            New Reading
          </Link>
          <Link to="/catalog" className="btn btn-ghost">
            Browse All Gems
          </Link>
        </div>
      </div>
    </div>
  );
}
