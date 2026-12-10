export type BorrowerPersonaId = 'college-student' | 'young-salaried' | 'gig-earner';

export type UnderwritingDecision = 'Instant Approve' | 'Cap & Approve' | 'Manual Review';

export interface BorrowerSignals {
  monthlyInflowInr: number;
  existingObligationsInr: number;
  upiOnTimePct: number;
  bounces90d: number;
  requestedAmountInr: number;
  tenureMonths: 1 | 3 | 6 | 9;
}

export interface BorrowerPersona {
  id: BorrowerPersonaId;
  shortLabel: string;
  title: string;
  city: string;
  bureauHistoryLabel: string;
  signals: BorrowerSignals;
}

export interface FeatureContribution {
  label: string;
  impactPoints: number;
  tone: 'positive' | 'negative' | 'neutral';
  detail: string;
}

export interface UnderwritingResult {
  altCreditScore: number;
  probabilityOfDefaultPct: number;
  decision: UnderwritingDecision;
  recommendedLimitInr: number;
  approvedAmountInr: number;
  monthlyAprPct: number;
  monthlyEmiInr: number;
  totalInterestInr: number;
  foirPct: number;
  stressedFoirPct: number;
  contributions: FeatureContribution[];
}
