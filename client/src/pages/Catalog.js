import React, { useState, useEffect } from "react";
import axios from "axios";
import GemCard from "../components/GemCard";

const FILTERS = {
  planet: ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"],
  rarity: ["Precious", "Semi-Precious", "Organic", "Common"],
};

export default function Catalog() {
  const [gems, setGems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ planet: "", rarity: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.planet) params.set("planet", filters.planet);
    if (filters.rarity) params.set("rarity", filters.rarity);

    axios.get(`/api/gemstones?${params.toString()}`)
      .then((res) => setGems(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  const displayed = gems.filter((g) =>
    !search || g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.sanskrit.toLowerCase().includes(search.toLowerCase()) ||
    g.intentions.some((i) => i.includes(search.toLowerCase()))
  );

  return (
    <div style={{ minHeight: "100vh", padding: "100px 24px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontSize: "0.75rem", letterSpacing: "0.2em",
            color: "var(--gold)", fontFamily: "var(--font-mono)",
            textTransform: "uppercase", marginBottom: 12,
          }}>All Gemstones</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, marginBottom: 8 }}>
            The Sacred Catalog
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
            {gems.length} gemstones across 9 planetary energies
          </p>
        </div>

        {/* Filters */}
        <div style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 40,
          padding: "20px",
          borderRadius: "var(--radius-lg)",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--border)",
        }}>
          <div style={{ flex: "1 1 200px" }}>
            <input
              type="text"
              placeholder="Search stones, properties…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ margin: 0 }}
            />
          </div>

          <select
            value={filters.planet}
            onChange={(e) => setFilters({ ...filters, planet: e.target.value })}
            style={{ flex: "0 1 160px", margin: 0 }}
          >
            <option value="">All Planets</option>
            {FILTERS.planet.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>

          <select
            value={filters.rarity}
            onChange={(e) => setFilters({ ...filters, rarity: e.target.value })}
            style={{ flex: "0 1 160px", margin: 0 }}
          >
            <option value="">All Types</option>
            {FILTERS.rarity.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>

          {(filters.planet || filters.rarity || search) && (
            <button
              className="btn btn-ghost"
              onClick={() => { setFilters({ planet: "", rarity: "" }); setSearch(""); }}
              style={{ padding: "10px 16px", fontSize: "0.8rem" }}
            >
              Clear filters ✕
            </button>
          )}
        </div>

        {/* Results count */}
        {(filters.planet || filters.rarity || search) && (
          <div style={{
            marginBottom: 24,
            fontSize: "0.85rem",
            color: "var(--text-secondary)",
          }}>
            Showing {displayed.length} of {gems.length} stones
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 20,
          }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{
                height: 280,
                borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border)",
              }} className="shimmer" />
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "80px 0",
            color: "var(--text-secondary)",
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p>No gemstones match your filters.</p>
            <button
              className="btn btn-ghost"
              onClick={() => { setFilters({ planet: "", rarity: "" }); setSearch(""); }}
              style={{ marginTop: 16 }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 20,
          }}>
            {displayed.map((gem) => (
              <GemCard key={gem.id} gem={gem} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
