import type { BorrowerPersona } from '../engine/types';

export const BORROWER_PERSONAS: BorrowerPersona[] = [
  {
    id: 'college-student',
    shortLabel: 'College Student',
    title: 'Final-Year B.Tech Student (Thin-File · 0 Credit Cards)',
    city: 'Kolkata, WB',
    bureauHistoryLabel: 'New-to-Credit (NTC)',
    signals: {
      monthlyInflowInr: 18000,
      existingObligationsInr: 1200,
      upiOnTimePct: 96,
      bounces90d: 0,
      requestedAmountInr: 12000,
      tenureMonths: 3,
    },
  },
  {
    id: 'young-salaried',
    shortLabel: 'Young Salaried',
    title: 'First-Job Data Analyst (1 Active BNPL Line)',
    city: 'Bengaluru, KA',
    bureauHistoryLabel: 'Thin Bureau · 14 mos',
    signals: {
      monthlyInflowInr: 42000,
      existingObligationsInr: 6500,
      upiOnTimePct: 91,
      bounces90d: 0,
      requestedAmountInr: 30000,
      tenureMonths: 6,
    },
  },
  {
    id: 'gig-earner',
    shortLabel: 'Gig / Delivery',
    title: 'Quick-Commerce Fleet Partner (Variable Weekly Payouts)',
    city: 'Pune, MH',
    bureauHistoryLabel: 'Sub-Prime / Volatile',
    signals: {
      monthlyInflowInr: 24000,
      existingObligationsInr: 7200,
      upiOnTimePct: 74,
      bounces90d: 2,
      requestedAmountInr: 25000,
      tenureMonths: 3,
    },
  },
];
