import { useState } from 'react';
import { USE_CASES } from '../../data/presentationData';
import { ImageWithFallback } from './ImageWithFallback';

export function UseCasesSlide() {
  const [activeTab, setActiveTab] = useState<string>(USE_CASES[0].id);
  const current = USE_CASES.find((item) => item.id === activeTab) ?? USE_CASES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">03 · Norge i praksis</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Hvor brukes droner i Norge i dag?
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          role="tablist"
          aria-label="Norske bruksområder for droner"
        >
          {USE_CASES.map((item) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px] lg:min-h-[380px]">
          <ImageWithFallback
            src={current.image}
            alt={current.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-xs font-medium text-sky-700">{current.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 leading-snug">
              {current.headline}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed">{current.summary}</p>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500">Eksempel fra norsk arbeidsliv</p>
              <p className="text-sm text-slate-700 leading-relaxed mt-1">
                {current.norwegianExample}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums block">
                {current.impactStat}
              </span>
              <span className="text-xs text-slate-500">{current.impactLabel}</span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Nyttige ferdigheter</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">{current.skills}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
