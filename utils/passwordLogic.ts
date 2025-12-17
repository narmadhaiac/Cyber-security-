import { PasswordAnalysis, ATTACK_SPEEDS, AttackScenario } from '../types';

/**
 * Analyzes the password to determine its strength and estimated entropy.
 * 
 * Logic Explained for Beginners:
 * 1. Character Pools: We check which types of characters are used (a-z, A-Z, 0-9, symbols).
 *    - Each set adds to the "Pool Size" (R).
 *    - Lowercase: 26, Uppercase: 26, Numbers: 10, Symbols: ~32.
 * 2. Entropy Calculation: Information density of the password.
 *    - Formula: Entropy (bits) = Length * log2(Pool Size).
 *    - Every bit of entropy doubles the difficulty for an attacker.
 * 3. Strength Score: A simple heuristic 0-4 scale based on regex matches and length.
 */
export const analyzePassword = (password: string): PasswordAnalysis => {
  const analysis: PasswordAnalysis = {
    length: password.length,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[^a-zA-Z0-9]/.test(password),
    score: 0,
    strength: 'Weak',
    entropy: 0,
    crackTimeSeconds: 0,
    tips: []
  };

  // 1. Calculate Pool Size
  let poolSize = 0;
  if (analysis.hasLower) poolSize += 26;
  if (analysis.hasUpper) poolSize += 26;
  if (analysis.hasNumber) poolSize += 10;
  if (analysis.hasSpecial) poolSize += 32; // Approx common symbols

  // Handle empty password case
  if (poolSize === 0) return analysis;

  // 2. Calculate Entropy
  analysis.entropy = Math.floor(password.length * Math.log2(poolSize));

  // 3. Calculate Score (0-4)
  let score = 0;
  if (password.length >= 8) score++;
  if (analysis.hasLower && analysis.hasUpper) score++;
  if (analysis.hasNumber) score++;
  if (analysis.hasSpecial) score++;
  
  // Bonus/Penalty logic
  if (password.length < 8) score = Math.min(score, 1); // Cap score if too short
  if (password.length > 12 && score >= 3) score = 4; // Bonus for length

  analysis.score = score;
  
  // Map score to Label
  if (score < 2) analysis.strength = 'Weak';
  else if (score === 2) analysis.strength = 'Medium';
  else if (score === 3) analysis.strength = 'Strong';
  else analysis.strength = 'Very Strong';

  // 4. Calculate Crack Time (Base: Fast GPU Rig)
  // We use the entropy to determine total combinations: 2^Entropy
  const combinations = Math.pow(2, analysis.entropy);
  // Default scenario for main display is GPU Rig
  analysis.crackTimeSeconds = combinations / ATTACK_SPEEDS[AttackScenario.GPU_RIG];

  // 5. Generate Tips
  if (password.length < 8) analysis.tips.push("Make it at least 8 characters long.");
  if (!analysis.hasLower) analysis.tips.push("Add lowercase letters.");
  if (!analysis.hasUpper) analysis.tips.push("Add uppercase letters.");
  if (!analysis.hasNumber) analysis.tips.push("Add numbers.");
  if (!analysis.hasSpecial) analysis.tips.push("Add special characters (@, #, !, etc).");
  if (analysis.strength === 'Strong' && password.length < 12) analysis.tips.push("Consider lengthening to 12+ characters for future-proofing.");

  return analysis;
};

/**
 * Formats a duration in seconds into a human-readable string.
 * e.g., "300 years", "2 minutes", "Instant"
 */
export const formatTime = (seconds: number): string => {
  if (seconds < 1e-4) return "Instantly";
  if (seconds < 1) return "Less than a second";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  
  const years = days / 365;
  if (years < 1000) return `${Math.round(years)} years`;
  if (years < 1_000_000) return `${Math.round(years / 1000)}k years`;
  if (years < 1_000_000_000) return `${Math.round(years / 1_000_000)} million years`;
  
  return "Centuries (Billions of years)";
};