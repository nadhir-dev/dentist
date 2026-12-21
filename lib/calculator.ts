export type GoalId = "straighten" | "replace" | "whiten" | "makeover";
export type MethodId = "aligners" | "veneers" | "implant";
export type LoyaltyId = "member" | "new";
export type DoctorId = "karim" | "lina" | "sara";
export type DurationUnit = "days" | "weeks" | "months";

export const TOTAL_TEETH = 28;
export const TEETH_PER_ARCH = 14;
export const SMILE_ZONE_TEETH = 14;

export interface CalculatorSelection {
  goal: GoalId;
  method: MethodId;
  loyalty: LoyaltyId;
  teeth: number[];
}

export interface DurationEstimate {
  unit: DurationUnit;
  count: number;
}

export interface CalculatorEstimate {
  complexity: number;
  duration: DurationEstimate;
  cost: { min: number; max: number };
  doctors: DoctorId[];
  plan: MethodId;
  discountPercent: number;
}

export interface GoalRule {
  durationFactor: number;
  costFactor: number;
  complexity: number;
}

export interface MethodRule {
  baseComplexity: number;
  weeks: number;
  costMin: number;
  costMax: number;
  doctors: DoctorId[];
}

export interface LoyaltyRule {
  discountPercent: number;
}

/**
 * Transparent rule table used by the treatment calculator.
 * Costs are indicative DZD ranges (TODO(real-data): replace with clinic pricing).
 */
export const GOAL_RULES: Record<GoalId, GoalRule> = {
  straighten: { durationFactor: 1, costFactor: 1, complexity: 45 },
  replace: { durationFactor: 1, costFactor: 1, complexity: 62 },
  whiten: { durationFactor: 0.2, costFactor: 0.3, complexity: 25 },
  makeover: { durationFactor: 1.35, costFactor: 1.55, complexity: 78 },
};

export const METHOD_RULES: Record<MethodId, MethodRule> = {
  aligners: {
    baseComplexity: 38,
    weeks: 26,
    costMin: 60000,
    costMax: 120000,
    doctors: ["karim"],
  },
  veneers: {
    baseComplexity: 52,
    weeks: 2,
    costMin: 85000,
    costMax: 150000,
    doctors: ["lina", "karim"],
  },
  implant: {
    baseComplexity: 68,
    weeks: 3,
    costMin: 75000,
    costMax: 145000,
    doctors: ["karim", "lina"],
  },
};

export const LOYALTY_RULES: Record<LoyaltyId, LoyaltyRule> = {
  member: { discountPercent: 10 },
  new: { discountPercent: 0 },
};

export const DEFAULT_SELECTION: CalculatorSelection = {
  goal: "replace",
  method: "implant",
  loyalty: "member",
  teeth: [3],
};

const DEFAULT_METHOD_FOR_GOAL: Record<GoalId, MethodId> = {
  straighten: "aligners",
  replace: "implant",
  whiten: "veneers",
  makeover: "veneers",
};

export function recommendedMethod(goal: GoalId): MethodId {
  return DEFAULT_METHOD_FOR_GOAL[goal];
}

/** Tooth slots are numbered 1..TOTAL_TEETH to match the arch selector labels. */
export function allTeeth(): number[] {
  return Array.from({ length: TOTAL_TEETH }, (_, index) => index + 1);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundToNearest(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function computeDuration(
  method: MethodId,
  goal: GoalId,
  coverage: number,
): DurationEstimate {
  const rule = METHOD_RULES[method];
  const goalRule = GOAL_RULES[goal];
  const rawDays = rule.weeks * 7 * goalRule.durationFactor * (0.85 + 0.15 * coverage);

  if (rawDays < 14) {
    return { unit: "days", count: Math.max(1, Math.round(rawDays)) };
  }

  if (rawDays < 84) {
    return { unit: "weeks", count: Math.max(2, Math.round(rawDays / 7)) };
  }

  return { unit: "months", count: Math.max(1, Math.round(rawDays / 30.44)) };
}

export function computeEstimate(selection: CalculatorSelection): CalculatorEstimate {
  const count = clamp(selection.teeth.length, 1, TOTAL_TEETH);
  const coverage = Math.min(1, count / SMILE_ZONE_TEETH);

  const methodRule = METHOD_RULES[selection.method];
  const goalRule = GOAL_RULES[selection.goal];
  const loyaltyRule = LOYALTY_RULES[selection.loyalty];

  const complexity = clamp(
    Math.round(
      methodRule.baseComplexity * 0.6 +
        goalRule.complexity * 0.4 +
        (coverage - 0.5) * 12,
    ),
    15,
    98,
  );

  const teethFactor = 0.35 + 0.65 * coverage;
  const costMultiplier =
    goalRule.costFactor * teethFactor * (1 - loyaltyRule.discountPercent / 100);

  const min = Math.max(5000, roundToNearest(methodRule.costMin * costMultiplier, 5000));
  const max = Math.max(min + 5000, roundToNearest(methodRule.costMax * costMultiplier, 5000));

  return {
    complexity,
    duration: computeDuration(selection.method, selection.goal, coverage),
    cost: { min, max },
    doctors: methodRule.doctors,
    plan: selection.method,
    discountPercent: loyaltyRule.discountPercent,
  };
}
