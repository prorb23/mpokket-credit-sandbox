import { describe, expect, it } from 'vitest';
import { BORROWER_PERSONAS } from '../../data/borrowerProfiles';
import { evaluateUnderwriting, formatInr } from '../creditUnderwriter';

describe('creditUnderwriter', () => {
  it('approves disciplined thin-file college student with 0 bounces', () => {
    const student = BORROWER_PERSONAS[0];
    const res = evaluateUnderwriting(student.signals, false);
    expect(res.altCreditScore).toBeGreaterThanOrEqual(700);
    expect(res.decision).toBe('Instant Approve');
    expect(res.approvedAmountInr).toBe(student.signals.requestedAmountInr);
    expect(res.foirPct).toBeLessThanOrEqual(45);
  });

  it('flags gig earner with 2 bounces for Manual Review', () => {
    const gig = BORROWER_PERSONAS[2];
    const res = evaluateUnderwriting(gig.signals, false);
    expect(res.decision).toBe('Manual Review');
    expect(res.approvedAmountInr).toBe(0);
  });

  it('reduces credit score and increases stressed FOIR under -20% income shock', () => {
    const salaried = BORROWER_PERSONAS[1];
    const normal = evaluateUnderwriting(salaried.signals, false);
    const stressed = evaluateUnderwriting(salaried.signals, true);
    expect(stressed.altCreditScore).toBeLessThan(normal.altCreditScore);
    expect(stressed.stressedFoirPct).toBeGreaterThan(normal.foirPct);
  });

  it('formats INR cleanly', () => {
    expect(formatInr(12500)).toBe('₹12,500');
  });
});
