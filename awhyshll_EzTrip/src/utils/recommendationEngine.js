import { destinations } from '../data/destinations';

/**
 * Recommendation Engine
 * Analyzes user preferences and returns matching destinations
 */

// Map interests to destination characteristics
const interestMapping = {
  adventure: ['Manali', 'Shimla', 'Jodhpur', 'North Goa'],
  culture: ['Jaipur', 'Udaipur', 'Agra', 'Varanasi', 'Jodhpur'],
  nature: ['Munnar', 'Alleppey', 'Manali', 'Shimla', 'South Goa'],
  food: ['Kochi', 'Varanasi', 'Jaipur', 'North Goa'],
  photography: ['Udaipur', 'Jaipur', 'Agra', 'Varanasi', 'Alleppey'],
  relaxation: ['Alleppey', 'South Goa', 'Munnar', 'Udaipur']
};

// Budget mapping (price per person per day estimate)
const budgetMapping = {
  budget: { min: 0, max: 3500 },      // ₹10K-25K for 7 days
  medium: { min: 3500, max: 7000 },   // ₹25K-50K for 7 days
  luxury: { min: 7000, max: 20000 }   // ₹50K+ for 7 days
};

/**
 * Calculate destination score based on user preferences
 */
function calculateScore(destination, userPreferences) {
  let score = 0;
  const { interests, budget } = userPreferences;

  // Score based on interests (max 100 points)
  interests.forEach(interest => {
    if (interestMapping[interest]?.includes(destination.name)) {
      score += 20; // Each matching interest adds 20 points
    }
  });

  // Bonus for featured destinations (10 points)
  if (destination.featured) {
    score += 10;
  }

  // Random factor for variety (0-10 points)
  score += Math.random() * 10;

  return score;
}

/**
 * Get recommended destinations based on user preferences
 */
export function getRecommendations(userPreferences) {
  const { travelers, duration, budget, interests } = userPreferences;

  // Flatten all destinations
  const allDestinations = Object.entries(destinations).flatMap(([state, dests]) =>
    dests.map(d => ({ ...d, state }))
  );

  // Calculate scores for each destination
  const scoredDestinations = allDestinations.map(dest => ({
    ...dest,
    score: calculateScore(dest, userPreferences)
  }));

  // Sort by score and return top recommendations
  const topRecommendations = scoredDestinations
    .sort((a, b) => b.score - a.score)
    .slice(0, 6); // Return top 6 recommendations

  // Calculate estimated costs
  const budgetRange = budgetMapping[budget];
  const estimatedCostPerPerson = Math.floor(
    (budgetRange.min + budgetRange.max) / 2 * parseInt(duration)
  );
  const totalCost = estimatedCostPerPerson * parseInt(travelers);

  return {
    destinations: topRecommendations,
    summary: {
      travelers: parseInt(travelers),
      duration: parseInt(duration),
      budget: budget,
      interests: interests,
      estimatedCostPerPerson,
      totalCost
    }
  };
}

/**
 * Get budget label
 */
export function getBudgetLabel(budget) {
  const labels = {
    budget: 'Budget Friendly',
    medium: 'Comfortable',
    luxury: 'Luxury'
  };
  return labels[budget] || 'Medium';
}

/**
 * Format currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
