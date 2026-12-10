import React from 'react';
import type { UnderwritingResult } from '../engine/types';
import { formatInr } from '../engine/creditUnderwriter';

interface ScoreGaugeCardProps {
  result: UnderwritingResult;
}

export const ScoreGaugeCard: React.FC<ScoreGaugeCardProps> = ({ result }) => {
  const pct = Math.max(0, Math.min(1, (result.altCreditScore - 300) / 600));
  const radius = 58;
  const circumference = Math.PI * radius; // semicircle
  const dashOffset = circumference * (1 - pct);

  const decisionTone =
    result.decision === 'Instant Approve'
      ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
      : result.decision === 'Cap & Approve'
      ? 'bg-amber-500/15 border-amber-400/35 text-amber-300'
      : 'bg-rose-500/15 border-rose-400/35 text-rose-300';

  const strokeColor =
    result.altCreditScore >= 720
      ? '#34d399'
      : result.altCreditScore >= 600
      ? '#fbbf24'
      : '#fb7185';

  return (
    <section className="glass-card rounded-2xl border border-white/[0.08] p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-4 flex flex-col items-center">
        <div className="relative w-44 h-24">
          <svg viewBox="0 0 140 80" className="w-full h-full">
            <path
              d="M 12 70 A 58 58 0 0 1 128 70"
              fill="none"
              stroke="#1e293b"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 12 70 A 58 58 0 0 1 128 70"
              fill="none"
              stroke={strokeColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
            <span className="text-3xl font-bold font-mono tabular-nums text-white">
              {result.altCreditScore}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400">
              Alt-Data Score (300–900)
            </span>
          </div>
        </div>
      </div>

      <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-3">
          <span className="text-[11px] text-slate-400">Decision</span>
          <div className="mt-1.5">
            <span
              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${decisionTone}`}
            >
              {result.decision}
            </span>
          </div>
          <p className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-400">
            PD: {result.probabilityOfDefaultPct}%
          </p>
        </div>

        <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-3">
          <span className="text-[11px] text-slate-400">Approved Amount</span>
          <div className="mt-1 text-lg font-bold font-mono tabular-nums text-emerald-300">
            {result.approvedAmountInr > 0
              ? formatInr(result.approvedAmountInr)
              : '₹0 (Hold)'}
          </div>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-400">
            Max Limit: {formatInr(result.recommendedLimitInr)}
          </p>
        </div>

        <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-3">
          <span className="text-[11px] text-slate-400">Monthly EMI</span>
          <div className="mt-1 text-lg font-bold font-mono tabular-nums text-white">
            {formatInr(result.monthlyEmiInr)}
          </div>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-400">
            {result.monthlyAprPct}%/mo interest
          </p>
        </div>

        <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-3">
          <span className="text-[11px] text-slate-400">FOIR Burden</span>
          <div
            className={`mt-1 text-lg font-bold font-mono tabular-nums ${
              result.foirPct <= 38 ? 'text-cyan-300' : 'text-rose-300'
            }`}
          >
            {result.foirPct}%
          </div>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-400">
            Stressed: {result.stressedFoirPct}%
          </p>
        </div>
      </div>
    </section>
  );
};
