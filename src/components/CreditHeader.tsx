import React from 'react';
import { Wallet, ShieldAlert } from 'lucide-react';
import type { BorrowerPersona, BorrowerPersonaId } from '../engine/types';

interface CreditHeaderProps {
  personas: BorrowerPersona[];
  selectedId: BorrowerPersonaId;
  onSelectPersona: (id: BorrowerPersonaId) => void;
  incomeStressActive: boolean;
  onToggleStress: () => void;
}

export const CreditHeader: React.FC<CreditHeaderProps> = ({
  personas,
  selectedId,
  onSelectPersona,
  incomeStressActive,
  onToggleStress,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#070B10]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-lime-400 p-[1px] shadow-lg shadow-emerald-500/20">
            <div className="h-full w-full rounded-[11px] bg-[#0B1219] flex items-center justify-center">
              <Wallet className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                mPokket Pulse
              </h1>
              <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                Alternate-Data Underwriting
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 text-[11px] text-slate-400">
                Built for mPokket
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Thin-File NTC Credit Scoring, FOIR Guardrails &amp; Instant EMI Stress Sandbox
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.08] p-1">
            {personas.map((p) => {
              const active = p.id === selectedId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPersona(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {p.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleStress}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
              incomeStressActive
                ? 'border-rose-400/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                : 'border-white/[0.1] bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            {incomeStressActive ? 'Stress Test: -20% Inflow ON' : 'Simulate -20% Income Shock'}
          </button>
        </div>
      </div>
    </header>
  );
};
