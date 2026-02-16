export function calculateHealthScore(product) {
  let score = 0;

  // Nutri-score (40)
  const nutriMap = { a: 40, b: 30, c: 20, d: 10, e: 0 };
  score += nutriMap[product.nutriscore_grade] ?? 0;

  // NOVA group (30)
  const novaMap = { 1: 30, 2: 20, 3: 10, 4: 0 };
  score += novaMap[product.nova_group] ?? 0;

  // Nutrient levels (20)
  let nutrientScore = 20;
  if (product.nutrient_levels?.sugars === "high") nutrientScore -= 8;
  if (product.nutrient_levels?.fat === "high") nutrientScore -= 8;
  if (product.nutrient_levels?.salt === "high") nutrientScore -= 4;
  score += Math.max(nutrientScore, 0);

  // Additives (10)
  if (product.additives_n === 0) score += 10;
  else if (product.additives_n <= 2) score += 5;

  return score;
}

export function getVerdict(score) {
  if (score >= 70) return "Healthy ✅";
  if (score >= 40) return "Moderate ⚠️";
  return "Unhealthy ❌";
}
