"use client";

import { useState } from "react";
import { calculateHealthScore, getVerdict } from "@/lib/healthScore";

export default function Home() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("name");
  const [rawProduct, setRawProduct] = useState(null);
  const [scoreData, setScoreData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!query) return;

    setLoading(true);
    setError("");
    setRawProduct(null);
    setScoreData(null);

    try {
      const res = await fetch(`/api/search?type=${type}&query=${query}`);
      const data = await res.json();

      let product = null;

      if (type === "barcode") {
        if (data.status !== 1) {
          setError("Product not found");
        } else {
          product = data.product;
        }
      }

      if (type === "name") {
        if (!data.products || data.products.length === 0) {
          setError("No products found");
        } else {
          product = data.products[0];
        }
      }

      if (product) {
        setRawProduct(product);

        const score = calculateHealthScore(product);
        const verdict = getVerdict(score);

        setScoreData({ score, verdict });
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🧾 Product Transparency Engine</h1>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="name">Search by Name</option>
        <option value="barcode">Search by Barcode</option>
      </select>

      <br /><br />

      <input
        type="text"
        placeholder={type === "barcode" ? "Enter barcode..." : "Enter product name..."}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {scoreData && (
        <>
          <h3>Health Score: {scoreData.score} / 100</h3>
          <h3>Verdict: {scoreData.verdict}</h3>
        </>
      )}

      {rawProduct && (
        <>
          <h2>📦 Raw Open Food Facts JSON</h2>
          <pre
            style={{
              background: "#0d1117",
              color: "#c9d1d9",
              padding: "1rem",
              maxHeight: "500px",
              overflow: "auto",
              fontSize: "0.8rem",
            }}
          >
            {JSON.stringify(rawProduct, null, 2)}
          </pre>
        </>
      )}
    </main>
  );
}
