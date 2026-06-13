import React from "react";
import { Link } from "react-router-dom";

export default function GemCard({ gem, rank, showReasons = false }) {
  return (
    <Link to={`/catalog/${gem.id}`} style={{ textDecoration: "none" }}>
      <div style={{
        position: "relative",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: `linear-gradient(135deg, ${gem.gradient[0]}18, ${gem.gradient[1]}10)`,
        border: `1px solid ${gem.color}30`,
        padding: "28px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        height: "100%",
      }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = `0 20px 60px ${gem.color}25`;
          e.currentTarget.style.borderColor = `${gem.color}60`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.borderColor = `${gem.color}30`;
        }}
      >
        {/* Rank badge */}
        {rank && (
          <div style={{
            position: "absolute", top: 16, right: 16,
            width: 28, height: 28,
            borderRadius: "50%",
            background: rank === 1 ? "linear-gradient(135deg, #C9A84C, #E8C97A)" : "rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.7rem", fontWeight: 700,
            color: rank === 1 ? "var(--void)" : "var(--text-secondary)",
            fontFamily: "var(--font-mono)",
          }}>
            #{rank}
          </div>
        )}

        {/* Gem orb */}
        <div style={{
          width: 72, height: 72,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, ${gem.gradient[0]}, ${gem.gradient[1]})`,
          marginBottom: 20,
          boxShadow: `0 8px 32px ${gem.color}50, inset 0 -4px 8px rgba(0,0,0,0.3), inset 0 4px 8px rgba(255,255,255,0.2)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28,
          animation: "float 4s ease-in-out infinite",
          animationDelay: `${Math.random() * 2}s`,
        }}>
          {gem.emoji}
        </div>

        {/* Name */}
        <div style={{ marginBottom: 4 }}>
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.4rem",
            fontWeight: 400,
            color: "var(--text-primary)",
            lineHeight: 1.1,
          }}>{gem.name}</h3>
          <div style={{
            fontSize: "0.75rem",
            color: gem.color,
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.1em",
            marginTop: 2,
          }}>{gem.sanskrit} • {gem.planet}</div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14, marginBottom: 14 }}>
          {gem.intentions.slice(0, 3).map((intent) => (
            <span key={intent} style={{
              padding: "3px 10px",
              borderRadius: 20,
              fontSize: "0.7rem",
              background: `${gem.color}18`,
              color: gem.color,
              border: `1px solid ${gem.color}30`,
              textTransform: "capitalize",
            }}>{intent.replace(/-/g, " ")}</span>
          ))}
        </div>

        {/* Match reasons */}
        {showReasons && gem.matchReasons && gem.matchReasons.length > 0 && (
          <div style={{
            marginTop: 12,
            padding: "12px",
            borderRadius: "var(--radius-sm)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border)",
          }}>
            {gem.matchReasons.slice(0, 2).map((reason, i) => (
              <div key={i} style={{
                fontSize: "0.78rem",
                color: "var(--text-secondary)",
                display: "flex", alignItems: "flex-start", gap: 6,
                marginBottom: i < 1 ? 4 : 0,
              }}>
                <span style={{ color: gem.color, flexShrink: 0, marginTop: 1 }}>✦</span>
                {reason}
              </div>
            ))}
          </div>
        )}

        {/* Price range */}
        <div style={{
          marginTop: 16,
          paddingTop: 16,
          borderTop: "1px solid var(--border)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>from</span>
          <span style={{ fontSize: "0.9rem", color: "var(--gold)", fontFamily: "var(--font-mono)" }}>
            ₹{gem.priceRange.low.toLocaleString()}
          </span>
        </div>
      </div>
    </Link>
  );
}
