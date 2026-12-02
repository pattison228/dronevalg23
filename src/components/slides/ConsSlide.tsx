import { useState } from 'react';
import { AlertTriangle, Ban, ShieldAlert } from 'lucide-react';
import { AIRSPACE_SCENARIOS, CON_ITEMS } from '../../data/presentationData';

export function ConsSlide() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(AIRSPACE_SCENARIOS[0].id);
  const scenario =
    AIRSPACE_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? AIRSPACE_SCENARIOS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-700">
            05 · Minus-siden — dette må du vite før du velger
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Ulempene og utfordringene i dronebransjen
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Et godt studievalg handler om å kjenne både det morsomme og det krevende. Her er
          utfordringene som følger med yrket.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CON_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ulempe · {item.category}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-2">{item.description}</p>
            </div>
            <p className="text-xs font-medium text-slate-800 mt-4 pt-3 border-t border-slate-100">
              {item.realityCheck}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Hurtigtest av Luftfartstilsynets regler
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">
              Har du lov til å fly her? Velg et scenario:
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
            {AIRSPACE_SCENARIOS.map((item) => {
              const isSelected = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(item.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {scenario.allowed === 'forbidden' ? (
                <Ban className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
              )}
              <span
                className={`text-sm font-bold ${
                  scenario.allowed === 'forbidden' ? 'text-red-700' : 'text-amber-700'
                }`}
              >
                {scenario.statusText}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
              {scenario.explanation}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 shrink-0">
            Kilde: Luftfartstilsynet
          </span>
        </div>
      </div>
    </div>
  );
}
