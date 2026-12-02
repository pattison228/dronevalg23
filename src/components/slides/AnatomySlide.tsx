import { useState } from 'react';
import { BookOpen, Cpu } from 'lucide-react';
import { DRONE_PARTS } from '../../data/presentationData';

export function AnatomySlide() {
  const [selectedId, setSelectedId] = useState<string>(DRONE_PARTS[0].id);
  const activePart = DRONE_PARTS.find((p) => p.id === selectedId) ?? DRONE_PARTS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">02 · Teknologi og oppbygning</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Hva er egentlig inni en drone?
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Klikk på de fem nummererte delene i tegningen for å se hvordan teknologien virker — og
          hvilke skolefag som ligger bak.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="relative w-full aspect-[16/10] bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full"
              role="img"
              aria-label="Teknisk skisse av en quadcopter-drone med fem klikkbare komponenter"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#grid)" />

              {/* Quadcopter arms */}
              <line x1="170" y1="125" x2="630" y2="375" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
              <line x1="630" y1="125" x2="170" y2="375" stroke="#334155" strokeWidth="14" strokeLinecap="round" />

              {/* Propeller discs */}
              {[
                { cx: 170, cy: 125 },
                { cx: 630, cy: 125 },
                { cx: 170, cy: 375 },
                { cx: 630, cy: 375 },
              ].map((rotor, idx) => (
                <g key={idx}>
                  <circle
                    cx={rotor.cx}
                    cy={rotor.cy}
                    r="66"
                    fill="rgba(2, 132, 199, 0.05)"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <line
                    x1={rotor.cx - 48}
                    y1={rotor.cy - 12}
                    x2={rotor.cx + 48}
                    y2={rotor.cy + 12}
                    stroke="#475569"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx={rotor.cx} cy={rotor.cy} r="14" fill="#0f172a" />
                </g>
              ))}

              {/* Main chassis */}
              <rect x="335" y="180" width="130" height="145" rx="18" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
              {/* Flight controller */}
              <rect x="360" y="198" width="80" height="44" rx="6" fill="#0284c7" />
              {/* Battery pack */}
              <rect x="355" y="255" width="90" height="52" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
              {/* GPS mast */}
              <line x1="595" y1="125" x2="624" y2="125" stroke="#0f172a" strokeWidth="2" />
              {/* Gimbal & camera */}
              <rect x="372" y="345" width="56" height="44" rx="10" fill="#0f172a" />
              <circle cx="400" cy="367" r="13" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
              <line x1="400" y1="325" x2="400" y2="345" stroke="#334155" strokeWidth="6" />
            </svg>

            {DRONE_PARTS.map((part) => {
              const isSelected = part.id === activePart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedId(part.id)}
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                  aria-label={`Velg ${part.name}`}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full font-mono text-sm font-semibold tabular-nums transition-all cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                    isSelected
                      ? 'bg-sky-700 text-white ring-4 ring-sky-200 scale-110'
                      : 'bg-white text-slate-900 border border-slate-300 hover:border-sky-600 hover:text-sky-700 shadow-sm'
                  }`}
                >
                  {part.number}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {DRONE_PARTS.map((part) => {
              const isSelected = part.id === activePart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedId(part.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span className="font-mono mr-1.5 tabular-nums">{part.number}.</span>
                  {part.name.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-medium text-sky-700">
                  Komponent {activePart.number} av 5
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">{activePart.name}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{activePart.role}</p>
              </div>
              <Cpu className="w-6 h-6 text-slate-400 shrink-0" aria-hidden="true" />
            </div>

            <p className="text-base text-slate-700 leading-relaxed">{activePart.description}</p>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-4">
              <span className="text-sm text-slate-600">{activePart.specLabel}</span>
              <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                {activePart.specValue}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Kobling til fag på ungdomsskolen & VGS
                </p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">
                  {activePart.schoolSubject}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
