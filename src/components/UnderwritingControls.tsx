import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { BorrowerSignals } from '../engine/types';
import { formatInr } from '../engine/creditUnderwriter';

interface UnderwritingControlsProps {
  signals: BorrowerSignals;
  onChange: (next: BorrowerSignals) => void;
}

export const UnderwritingControls: React.FC<UnderwritingControlsProps> = ({
  signals,
  onChange,
}) => {
  return (
    <section className="glass-card rounded-2xl border border-white/[0.08] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-emerald-400" />
          <h2 className="text-sm font-semibold text-white">
            Borrower Cashflow &amp; Loan Parameters
          </h2>
        </div>
        <span className="text-[11px] text-slate-400">Live score recalculation</span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-300">Requested Loan Principal</span>
            <span className="font-mono tabular-nums font-semibold text-emerald-300">
              {formatInr(signals.requestedAmountInr)}
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={50000}
            step={1000}
            value={signals.requestedAmountInr}
            onChange={(e) =>
              onChange({ ...signals, requestedAmountInr: Number(e.target.value) })
            }
            aria-label="Requested loan principal"
            className="w-full h-2 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-300">Monthly Net Bank Inflow</span>
            <span className="font-mono tabular-nums font-semibold text-white">
              {formatInr(signals.monthlyInflowInr)}
            </span>
          </div>
          <input
            type="range"
            min={8000}
            max={80000}
            step={1000}
            value={signals.monthlyInflowInr}
            onChange={(e) =>
              onChange({ ...signals, monthlyInflowInr: Number(e.target.value) })
            }
            aria-label="Monthly net bank inflow"
            className="w-full h-2 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-300">UPI Utility &amp; Rent On-Time %</span>
            <span className="font-mono tabular-nums font-semibold text-cyan-300">
              {signals.upiOnTimePct}%
            </span>
          </div>
          <input
            type="range"
            min={60}
            max={100}
            step={1}
            value={signals.upiOnTimePct}
            onChange={(e) =>
              onChange({ ...signals, upiOnTimePct: Number(e.target.value) })
            }
            aria-label="UPI on-time percentage"
            className="w-full h-2 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-cyan-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">
              Repayment Tenure
            </span>
            <div className="grid grid-cols-4 gap-1">
              {([1, 3, 6, 9] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onChange({ ...signals, tenureMonths: t })}
                  className={`rounded-lg py-1.5 text-xs font-mono font-medium border transition-colors ${
                    signals.tenureMonths === t
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/[0.08] bg-[#070B10]/70 text-slate-400 hover:text-white'
                  }`}
                >
                  {t}m
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">
              90-Day NACH Bounces
            </span>
            <div className="grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => onChange({ ...signals, bounces90d: b })}
                  className={`rounded-lg py-1.5 text-xs font-mono font-medium border transition-colors ${
                    signals.bounces90d === b
                      ? 'border-rose-400/50 bg-rose-500/20 text-rose-300'
                      : 'border-white/[0.08] bg-[#070B10]/70 text-slate-400 hover:text-white'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
