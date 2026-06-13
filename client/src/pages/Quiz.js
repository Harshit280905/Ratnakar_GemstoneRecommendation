import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext";

const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const ZODIAC_EMOJI = {
  Aries: "♈", Taurus: "♉", Gemini: "♊", Cancer: "♋", Leo: "♌",
  Virgo: "♍", Libra: "♎", Scorpio: "♏", Sagittarius: "♐",
  Capricorn: "♑", Aquarius: "♒", Pisces: "♓"
};

const INTENTIONS = [
  { id: "love", label: "Love & Relationships", emoji: "💕" },
  { id: "career", label: "Career & Success", emoji: "🚀" },
  { id: "prosperity", label: "Prosperity & Wealth", emoji: "💰" },
  { id: "healing", label: "Health & Healing", emoji: "🌿" },
  { id: "spiritual-growth", label: "Spiritual Growth", emoji: "🔮" },
  { id: "protection", label: "Protection", emoji: "🛡️" },
  { id: "wisdom", label: "Wisdom & Clarity", emoji: "🧠" },
  { id: "confidence", label: "Confidence & Courage", emoji: "⚡" },
  { id: "calm", label: "Peace & Calm", emoji: "🕊️" },
  { id: "intuition", label: "Intuition & Psychic", emoji: "👁️" },
];

const CONCERNS = [
  { id: "career", label: "Career plateau" },
  { id: "love", label: "Relationship struggles" },
  { id: "wealth", label: "Financial blocks" },
  { id: "health", label: "Health challenges" },
  { id: "mental", label: "Anxiety or mental fog" },
  { id: "spiritual", label: "Spiritual disconnection" },
];

const EXPERIENCE = [
  { id: "beginner", label: "New to gemstones", desc: "Just starting your journey" },
  { id: "intermediate", label: "Some experience", desc: "Owned a few healing stones" },
  { id: "advanced", label: "Practiced", desc: "Deep knowledge of Vedic gems" },
];

const STEPS = ["Birth Details", "Your Intentions", "Primary Concern", "Experience", "Budget"];

export default function Quiz() {
  const navigate = useNavigate();
  const { setRecommendations, setQuizData } = useApp();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    birthDate: "",
    zodiac: "",
    intentions: [],
    concern: "",
    experience: "beginner",
    budget: "",
    name: "",
  });

  const canProceed = () => {
    if (step === 0) return form.birthDate || form.zodiac;
    if (step === 1) return form.intentions.length >= 1;
    if (step === 2) return form.concern !== "";
    if (step === 3) return form.experience !== "";
    if (step === 4) return form.budget !== "" && parseInt(form.budget) >= 500;
    return true;
  };

  const toggleIntention = (id) => {
    setForm((prev) => ({
      ...prev,
      intentions: prev.intentions.includes(id)
        ? prev.intentions.filter((i) => i !== id)
        : prev.intentions.length < 4
        ? [...prev.intentions, id]
        : prev.intentions,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/recommend", {
        birthDate: form.birthDate,
        zodiac: form.zodiac,
        intentions: form.intentions,
        budget: parseInt(form.budget),
        experience: form.experience,
        concern: form.concern,
      });
      setRecommendations(data);
      setQuizData(form);
      navigate("/results");
    } catch (err) {
      toast.error("Could not generate recommendations. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "100px 24px 60px",
    }}>
      {/* Progress */}
      <div style={{ width: "100%", maxWidth: 600, marginBottom: 48 }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
          alignItems: "center",
        }}>
          <span style={{
            fontSize: "0.75rem", fontFamily: "var(--font-mono)",
            color: "var(--text-muted)", letterSpacing: "0.1em",
          }}>STEP {step + 1} OF {STEPS.length}</span>
          <span style={{ fontSize: "0.8rem", color: "var(--gold)" }}>{STEPS[step]}</span>
        </div>
        <div style={{
          height: 2,
          background: "var(--border)",
          borderRadius: 1,
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--amethyst), var(--gold))",
            transition: "width 0.4s ease",
            borderRadius: 1,
          }} />
        </div>
      </div>

      {/* Card */}
      <div style={{
        width: "100%",
        maxWidth: 600,
        borderRadius: "var(--radius-xl)",
        border: "1px solid var(--border)",
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        padding: "40px",
        animation: "fade-up 0.4s ease",
      }}>

        {/* Step 0: Birth Details */}
        {step === 0 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
              When were you born?
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 32 }}>
              Your birth date determines your zodiac and planetary ruler — the foundation of your gemstone alignment.
            </p>

            <div style={{ marginBottom: 24 }}>
              <label>Your Name (optional)</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="How shall we address you?"
              />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label>Birth Date</label>
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => setForm({ ...form, birthDate: e.target.value, zodiac: "" })}
                max={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div style={{
              display: "flex", alignItems: "center", gap: 16,
              color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: 24,
            }}>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              or select manually
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            </div>

            <div>
              <label>Zodiac Sign</label>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 8,
              }}>
                {ZODIAC_SIGNS.map((sign) => (
                  <button
                    key={sign}
                    onClick={() => setForm({ ...form, zodiac: sign, birthDate: "" })}
                    style={{
                      padding: "10px 4px",
                      borderRadius: "var(--radius-sm)",
                      border: `1px solid ${form.zodiac === sign ? "var(--gold)" : "var(--border)"}`,
                      background: form.zodiac === sign ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.03)",
                      color: form.zodiac === sign ? "var(--gold)" : "var(--text-secondary)",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                      textAlign: "center",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <div style={{ fontSize: 16, marginBottom: 2 }}>{ZODIAC_EMOJI[sign]}</div>
                    <div>{sign}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Intentions */}
        {step === 1 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
              What are you seeking?
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 32 }}>
              Choose up to 4 intentions. These shape which gemstones will resonate most with your energy.
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 10,
            }}>
              {INTENTIONS.map((intent) => {
                const selected = form.intentions.includes(intent.id);
                return (
                  <button
                    key={intent.id}
                    onClick={() => toggleIntention(intent.id)}
                    style={{
                      padding: "14px 16px",
                      borderRadius: "var(--radius-md)",
                      border: `1px solid ${selected ? "var(--gold)" : "var(--border)"}`,
                      background: selected ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                      color: selected ? "var(--gold)" : "var(--text-secondary)",
                      cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 10,
                      fontSize: "0.85rem", textAlign: "left",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{intent.emoji}</span>
                    {intent.label}
                    {selected && <span style={{ marginLeft: "auto", fontSize: "0.7rem" }}>✓</span>}
                  </button>
                );
              })}
            </div>
            {form.intentions.length === 4 && (
              <p style={{ marginTop: 12, fontSize: "0.78rem", color: "var(--gold)", textAlign: "center" }}>
                Maximum 4 intentions selected
              </p>
            )}
          </div>
        )}

        {/* Step 2: Primary Concern */}
        {step === 2 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
              What's your biggest challenge?
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 32 }}>
              Knowing your primary concern helps us surface the most targeted recommendations.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {CONCERNS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setForm({ ...form, concern: c.id })}
                  style={{
                    padding: "16px 20px",
                    borderRadius: "var(--radius-md)",
                    border: `1px solid ${form.concern === c.id ? "var(--gold)" : "var(--border)"}`,
                    background: form.concern === c.id ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                    color: form.concern === c.id ? "var(--gold)" : "var(--text-secondary)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.9rem",
                    transition: "all 0.15s ease",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                  }}
                >
                  {c.label}
                  {form.concern === c.id && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Experience */}
        {step === 3 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
              Your gemstone experience?
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 32 }}>
              This helps us tailor recommendations — beginners benefit from gentler stones.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {EXPERIENCE.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setForm({ ...form, experience: e.id })}
                  style={{
                    padding: "20px 24px",
                    borderRadius: "var(--radius-md)",
                    border: `1px solid ${form.experience === e.id ? "var(--gold)" : "var(--border)"}`,
                    background: form.experience === e.id ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{
                    fontSize: "0.95rem",
                    color: form.experience === e.id ? "var(--gold)" : "var(--text-primary)",
                    fontWeight: 500, marginBottom: 4,
                  }}>{e.label}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{e.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Budget */}
        {step === 4 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
              Your budget for a stone?
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 32 }}>
              We'll only recommend gemstones available within your range. Minimum ₹500.
            </p>

            <div style={{ marginBottom: 32 }}>
              <label>Budget (INR ₹)</label>
              <input
                type="number"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="e.g. 10000"
                min="500"
              />
              {form.budget && parseInt(form.budget) < 500 && (
                <p style={{ marginTop: 8, fontSize: "0.78rem", color: "#FF6B6B" }}>
                  Minimum budget is ₹500
                </p>
              )}
            </div>

            {/* Quick-select amounts */}
            <div>
              <label>Quick select</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                {[2000, 5000, 10000, 25000, 50000, 100000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setForm({ ...form, budget: amt.toString() })}
                    style={{
                      padding: "10px",
                      borderRadius: "var(--radius-sm)",
                      border: `1px solid ${form.budget === amt.toString() ? "var(--gold)" : "var(--border)"}`,
                      background: form.budget === amt.toString() ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                      color: form.budget === amt.toString() ? "var(--gold)" : "var(--text-secondary)",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      fontFamily: "var(--font-mono)",
                      transition: "all 0.15s ease",
                    }}
                  >
                    ₹{amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 40,
          gap: 12,
        }}>
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="btn btn-ghost"
            disabled={step === 0}
            style={{ flex: 1 }}
          >
            ← Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="btn btn-primary"
              disabled={!canProceed()}
              style={{ flex: 2 }}
            >
              Continue →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="btn btn-primary"
              disabled={!canProceed() || loading}
              style={{ flex: 2 }}
            >
              {loading ? "Reading the stars…" : "Reveal My Stones ✦"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
