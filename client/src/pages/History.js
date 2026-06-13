import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { format } from "date-fns";

export default function History() {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReadings = () => {
    axios.get("/api/readings")
      .then((res) => setReadings(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(fetchReadings, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/readings/${id}`);
      setReadings((prev) => prev.filter((r) => r.id !== id));
      toast.success("Reading removed");
    } catch {
      toast.error("Could not delete reading.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>

        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontSize: "0.75rem", letterSpacing: "0.2em",
            color: "var(--gold)", fontFamily: "var(--font-mono)",
            textTransform: "uppercase", marginBottom: 12,
          }}>Reading History</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}>
            Your past readings
          </h1>
        </div>

        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{
                height: 120, borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border)",
              }} className="shimmer" />
            ))}
          </div>
        ) : readings.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "80px 0",
            color: "var(--text-secondary)",
          }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🔮</div>
            <h2 style={{
              fontFamily: "var(--font-display)", fontWeight: 300,
              fontSize: "1.8rem", marginBottom: 12,
            }}>No readings yet</h2>
            <p style={{ marginBottom: 32 }}>Your saved gemstone readings will appear here.</p>
            <Link to="/quiz" className="btn btn-primary">
              Get Your First Reading ✦
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {readings.map((reading) => {
              const gem = reading.primary;
              if (!gem) return null;
              return (
                <div key={reading.id} style={{
                  borderRadius: "var(--radius-lg)",
                  background: `linear-gradient(135deg, ${gem.gradient[0]}12, transparent)`,
                  border: `1px solid ${gem.color}30`,
                  padding: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  transition: "all 0.2s ease",
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${gem.color}55`;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${gem.color}30`;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Gem orb */}
                  <div style={{
                    width: 56, height: 56, flexShrink: 0,
                    borderRadius: "50%",
                    background: `radial-gradient(circle at 35% 30%, ${gem.gradient[0]}, ${gem.gradient[1]})`,
                    boxShadow: `0 4px 20px ${gem.color}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22,
                  }}>
                    {gem.emoji}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap",
                      marginBottom: 4,
                    }}>
                      <h3 style={{
                        fontFamily: "var(--font-display)", fontWeight: 400,
                        fontSize: "1.3rem",
                      }}>{gem.name}</h3>
                      {reading.zodiac && (
                        <span style={{
                          fontSize: "0.75rem",
                          color: gem.color,
                          fontFamily: "var(--font-mono)",
                        }}>{reading.zodiac}</span>
                      )}
                    </div>

                    {reading.name && reading.name !== "Anonymous" && (
                      <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: 4 }}>
                        For {reading.name}
                      </div>
                    )}

                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {(reading.profile?.intentions || []).slice(0, 3).map((intent) => (
                        <span key={intent} style={{
                          padding: "2px 8px",
                          borderRadius: 20,
                          fontSize: "0.68rem",
                          background: `${gem.color}15`,
                          color: gem.color,
                          textTransform: "capitalize",
                        }}>{intent.replace(/-/g, " ")}</span>
                      ))}
                    </div>
                  </div>

                  {/* Date + actions */}
                  <div style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "flex-end", gap: 8, flexShrink: 0,
                  }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                      {format(new Date(reading.savedAt), "MMM d, yyyy")}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Link
                        to={`/catalog/${gem.id}`}
                        style={{
                          fontSize: "0.75rem", color: gem.color,
                          textDecoration: "none", padding: "4px 10px",
                          border: `1px solid ${gem.color}30`,
                          borderRadius: 6,
                        }}
                      >
                        Details
                      </Link>
                      <button
                        onClick={() => handleDelete(reading.id)}
                        style={{
                          fontSize: "0.75rem", color: "var(--text-muted)",
                          background: "none", border: "1px solid var(--border)",
                          borderRadius: 6, padding: "4px 10px",
                          cursor: "pointer",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
