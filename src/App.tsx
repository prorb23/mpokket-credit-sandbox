import { useMemo, useState } from 'react';
import { BORROWER_PERSONAS } from './data/borrowerProfiles';
import { evaluateUnderwriting } from './engine/creditUnderwriter';
import type { BorrowerPersonaId, BorrowerSignals } from './engine/types';
import { CreditHeader } from './components/CreditHeader';
import { ScoreGaugeCard } from './components/ScoreGaugeCard';
import { UnderwritingControls } from './components/UnderwritingControls';
import { AttributionAndEmiPanel } from './components/AttributionAndEmiPanel';

export function App() {
  const [selectedId, setSelectedId] = useState<BorrowerPersonaId>(
    BORROWER_PERSONAS[0].id
  );
  const [signals, setSignals] = useState<BorrowerSignals>(
    BORROWER_PERSONAS[0].signals
  );
  const [incomeStressActive, setIncomeStressActive] = useState<boolean>(false);

  const persona = useMemo(
    () => BORROWER_PERSONAS.find((p) => p.id === selectedId) ?? BORROWER_PERSONAS[0],
    [selectedId]
  );

  const handleSelectPersona = (id: BorrowerPersonaId) => {
    const next = BORROWER_PERSONAS.find((p) => p.id === id) ?? BORROWER_PERSONAS[0];
    setSelectedId(next.id);
    setSignals({ ...next.signals });
  };

  const result = useMemo(
    () => evaluateUnderwriting(signals, incomeStressActive),
    [signals, incomeStressActive]
  );

  return (
    <div className="min-h-screen bg-[#070B10] text-slate-100 flex flex-col relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-40 h-96 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_65%)]"
      />

      <CreditHeader
        personas={BORROWER_PERSONAS}
        selectedId={persona.id}
        onSelectPersona={handleSelectPersona}
        incomeStressActive={incomeStressActive}
        onToggleStress={() => setIncomeStressActive((prev) => !prev)}
      />

      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="glass-card rounded-2xl border border-white/[0.08] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
              {persona.city} · {persona.bureauHistoryLabel}
            </span>
            <h2 className="text-sm sm:text-base font-semibold text-white">
              {persona.title}
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-400">
            Existing EMIs: ₹{signals.existingObligationsInr.toLocaleString('en-IN')}/mo
          </span>
        </div>

        <ScoreGaugeCard result={result} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6">
            <UnderwritingControls signals={signals} onChange={setSignals} />
          </div>
          <div className="lg:col-span-6">
            <AttributionAndEmiPanel
              result={result}
              tenureMonths={signals.tenureMonths}
            />
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-4 text-center text-xs text-slate-500">
        mPokket Pulse · Alternate-Data Underwriting &amp; EMI Stress Sandbox built for{' '}
        <a
          href="https://www.mpokket.in"
          target="_blank"
          rel="noreferrer"
          className="text-emerald-400 hover:underline"
        >
          mPokket
        </a>
      </footer>
    </div>
  );
}

export default App;
