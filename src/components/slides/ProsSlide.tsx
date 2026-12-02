import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PRO_ITEMS } from '../../data/presentationData';

type ComparisonMode = 'helicopter' | 'drone';

const COMPARISON_DATA: Record<
  ComparisonMode,
  {
    title: string;
    cost: string;
    setupTime: string;
    co2: string;
    risk: string;
  }
> = {
  helicopter: {
    title: 'Bemannet helikopter (tradisjonell linjeinspeksjon)',
    cost: '25 000 – 45 000 kr / dag',
    setupTime: '60 – 120 min klargjøring',
    co2: 'ca. 450 kg CO₂ per flytime',
    risk: 'Pilot og tekniker i lufta nær høyspent',
  },
  drone: {
    title: 'Industridrone (moderne inspeksjon)',
    cost: '4 000 – 9 000 kr / dag',
    setupTime: '5 – 10 min klargjøring',
    co2: 'ca. 0,1 kg CO₂ per flytime (strøm)',
    risk: 'Operatør står trygt på bakken',
  },
};

export function ProsSlide() {
  const [mode, setMode] = useState<ComparisonMode>('drone');
  const activeComparison = COMPARISON_DATA[mode];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-700">
            04 · Pluss-siden — derfor vokser bransjen
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Alle fordelene med droner og dronekarriere
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Droner erstatter ikke bare kameraer — de løser farlige oppgaver tryggere, billigere og
          langt mer klimavennlig.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRO_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-emerald-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Fordel · {item.category}</span>
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.description}</p>
            </div>
            <p className="font-mono text-xs font-medium text-slate-800 mt-4 pt-3 border-t border-slate-100 tabular-nums">
              {item.metric}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">Sammenligning i praksis</p>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">{activeComparison.title}</h3>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMode('helicopter')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'helicopter'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Helikopter
            </button>
            <button
              type="button"
              onClick={() => setMode('drone')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'drone'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Industridrone
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
          <div>
            <p className="text-xs text-slate-500">Typisk dagspris</p>
            <p className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              {activeComparison.cost}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Klargjøringstid</p>
            <p className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              {activeComparison.setupTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Klimaavtrykk</p>
            <p className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              {activeComparison.co2}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Sikkerhet for mannskap</p>
            <p className="text-sm font-semibold text-slate-900 mt-1">{activeComparison.risk}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
