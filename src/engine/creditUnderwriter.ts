import type {
  BorrowerSignals,
  FeatureContribution,
  UnderwritingDecision,
  UnderwritingResult,
} from './types';

/**
 * Deterministic alternate-data credit scoring & EMI affordability engine.
 * Models thin-file / New-to-Credit underwriting using UPI discipline,
 * cashflow inflow, NACH/UPI bounce history, and FOIR stress testing.
 */
export function evaluateUnderwriting(
  signals: BorrowerSignals,
  incomeStressActive: boolean
): UnderwritingResult {
  const effectiveInflow = incomeStressActive
    ? Math.round(signals.monthlyInflowInr * 0.8)
    : signals.monthlyInflowInr;

  const baseScore = 540;
  const inflowPts = Math.min(140, Math.round((effectiveInflow / 50000) * 140));
  const upiPts = Math.round(((signals.upiOnTimePct - 60) / 40) * 160);
  const bouncePenalty = signals.bounces90d * 65;

  const rawScore = baseScore + inflowPts + upiPts - bouncePenalty;
  const altCreditScore = Math.max(300, Math.min(900, rawScore));

  // Map score [300..900] -> PD [18% .. 1.2%]
  const pdRaw = 18 - ((altCreditScore - 300) / 600) * 16.8;
  const probabilityOfDefaultPct = Number(Math.max(1.2, pdRaw).toFixed(1));

  // Risk-based monthly interest rate (2.0% to 3.5% per month)
  const monthlyAprPct = Number(
    (altCreditScore >= 760 ? 2.0 : altCreditScore >= 660 ? 2.6 : 3.4).toFixed(1)
  );

  // Max safe EMI = 38% FOIR minus existing obligations
  const maxSafeEmi = Math.max(
    0,
    effectiveInflow * 0.38 - signals.existingObligationsInr
  );

  // Calculate recommended limit based on max safe EMI & score multiplier
  const scoreLimitCap =
    altCreditScore >= 760 ? 50000 : altCreditScore >= 650 ? 32000 : 12000;
  const emiSupportedPrincipal = Math.round(
    (maxSafeEmi * signals.tenureMonths) /
      (1 + (monthlyAprPct / 100) * signals.tenureMonths)
  );
  const recommendedLimitInr = Math.max(
    1000,
    Math.min(scoreLimitCap, Math.floor(emiSupportedPrincipal / 500) * 500)
  );

  let decision: UnderwritingDecision = 'Instant Approve';
  if (altCreditScore < 600 || signals.bounces90d >= 2 || maxSafeEmi < 500) {
    decision = 'Manual Review';
  } else if (signals.requestedAmountInr > recommendedLimitInr) {
    decision = 'Cap & Approve';
  }

  const approvedAmountInr =
    decision === 'Manual Review'
      ? 0
      : Math.min(signals.requestedAmountInr, recommendedLimitInr);

  const principalForCalc =
    approvedAmountInr > 0 ? approvedAmountInr : signals.requestedAmountInr;
  const totalInterestInr = Math.round(
    principalForCalc * (monthlyAprPct / 100) * signals.tenureMonths
  );
  const monthlyEmiInr = Math.round(
    (principalForCalc + totalInterestInr) / signals.tenureMonths
  );

  const totalMonthlyOutflow = signals.existingObligationsInr + monthlyEmiInr;
  const foirPct =
    signals.monthlyInflowInr > 0
      ? Math.round((totalMonthlyOutflow / signals.monthlyInflowInr) * 100)
      : 100;
  const stressedFoirPct =
    signals.monthlyInflowInr > 0
      ? Math.round((totalMonthlyOutflow / (signals.monthlyInflowInr * 0.8)) * 100)
      : 100;

  const contributions: FeatureContribution[] = [
    {
      label: 'UPI Utility & Rent Discipline',
      impactPoints: upiPts,
      tone: upiPts >= 80 ? 'positive' : 'negative',
      detail: `${signals.upiOnTimePct}% on-time recurring merchant/rent settlements`,
    },
    {
      label: 'Verified Monthly Cashflow',
      impactPoints: inflowPts,
      tone: inflowPts >= 60 ? 'positive' : 'neutral',
      detail: `₹${effectiveInflow.toLocaleString('en-IN')}/mo net bank inflow`,
    },
    {
      label: '90-Day NACH / UPI Bounces',
      impactPoints: -bouncePenalty,
      tone: bouncePenalty === 0 ? 'positive' : 'negative',
      detail:
        signals.bounces90d === 0
          ? 'Zero auto-debit failures in last 90 days'
          : `${signals.bounces90d} bounce(s) flagged — high delinquency signal`,
    },
  ];

  return {
    altCreditScore,
    probabilityOfDefaultPct,
    decision,
    recommendedLimitInr,
    approvedAmountInr,
    monthlyAprPct,
    monthlyEmiInr,
    totalInterestInr,
    foirPct,
    stressedFoirPct,
    contributions,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
