import React from 'react';
import { BarChart3, ShieldCheck } from 'lucide-react';
import type { UnderwritingResult } from '../engine/types';
import { formatInr } from '../engine/creditUnderwriter';

interface AttributionAndEmiPanelProps {
  result: UnderwritingResult;
  tenureMonths: number;
}

export const AttributionAndEmiPanel: React.FC<AttributionAndEmiPanelProps> = ({
  result,
  tenureMonths,
}) => {
  return (
    <section className="glass-card rounded-2xl border border-white/[0.08] p-5 space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">
              Alternate-Data Score Attribution
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Base: 540 pts</span>
        </div>

        <div className="space-y-2.5">
          {result.contributions.map((c) => {
            const sign = c.impactPoints >= 0 ? '+' : '';
            const badgeColor =
              c.tone === 'positive'
                ? 'text-emerald-300 bg-emerald-500/15 border-emerald-400/25'
                : c.tone === 'negative'
                ? 'text-rose-300 bg-rose-500/15 border-rose-400/25'
                : 'text-slate-300 bg-white/[0.06] border-white/[0.1]';

            return (
              <div
                key={c.label}
                className="rounded-xl border border-white/[0.06] bg-[#070B10]/80 p-3 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-white">{c.label}</div>
                  <div className="text-[11px] text-slate-400">{c.detail}</div>
                </div>
                <span
                  className={`shrink-0 rounded-lg border px-2 py-0.5 text-xs font-mono tabular-nums font-semibold ${badgeColor}`}
                >
                  {sign}
                  {c.impactPoints} pts
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              EMI &amp; Total Repayment Summary ({tenureMonths} months)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-2.5">
            <div className="text-[10px] text-slate-400">Monthly EMI</div>
            <div className="mt-1 text-sm font-bold font-mono tabular-nums text-white">
              {formatInr(result.monthlyEmiInr)}
            </div>
          </div>
          <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-2.5">
            <div className="text-[10px] text-slate-400">Total Interest</div>
            <div className="mt-1 text-sm font-bold font-mono tabular-nums text-amber-300">
              {formatInr(result.totalInterestInr)}
            </div>
          </div>
          <div className="rounded-xl bg-[#070B10]/80 border border-white/[0.06] p-2.5">
            <div className="text-[10px] text-slate-400">FOIR Ceiling</div>
            <div className="mt-1 text-sm font-bold font-mono tabular-nums text-emerald-300">
              38% Safe
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
