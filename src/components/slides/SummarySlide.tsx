import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

interface PollOption {
  id: string;
  label: string;
  initialVotes: number;
}

const INITIAL_POLL: PollOption[] = [
  { id: 'elektro_tif', label: 'Vurderer yrkesfag (Elektro / TIF)', initialVotes: 9 },
  { id: 'realfag', label: 'Vurderer Studiespesialisering (Realfag)', initialVotes: 6 },
  { id: 'im', label: 'Vurderer IT og medieproduksjon (IM)', initialVotes: 5 },
  { id: 'other', label: 'Interessant, men velger noe annet', initialVotes: 4 },
];

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Test reglene gratis på flydrone.no',
    detail: 'Allerede som 16-åring kan du ta nettkurs og eksamen for åpent A1/A3-sertifikat.',
  },
  {
    step: '02',
    title: 'Snakk med elever og lærere i dag',
    detail: 'Spør hva de faktisk lager på verkstedet i Elektro, TIF, IM og Realfag på denne skolen.',
  },
  {
    step: '03',
    title: 'Prøv en drone-simulator hjemme',
    detail: 'Du trenger ikke dyr drone for å teste om du liker det — prøv en FPV- eller flysimulator.',
  },
  {
    step: '04',
    title: 'Husk søknadsfristen 1. mars',
    detail: 'Registrer dine tre ønsker i riktig rekkefølge på vigo.no sammen med rådgiver eller foresatte.',
  },
];

export function SummarySlide() {
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>(() =>
    Object.fromEntries(INITIAL_POLL.map((o) => [o.id, o.initialVotes])),
  );

  const handleVote = (id: string) => {
    setVotes((prev) => {
      const next = { ...prev };
      if (selectedVote && next[selectedVote] > 0) {
        next[selectedVote] -= 1;
      }
      next[id] = (next[id] ?? 0) + 1;
      return next;
    });
    setSelectedVote(id);
  };

  const totalVotes = Object.values(votes).reduce((sum, n) => sum + n, 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-slate-500">08 · Oppsummering & veien videre</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          Er droner og teknologi noe for deg?
        </h2>
      </div>

      {/* Side-by-side Pros vs Cons Verdict */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm pb-3 border-b border-slate-100">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kort oppsummert: Pluss</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li>• Du jobber med fremtidsrettet teknologi som redder liv og kutter klimautslipp.</li>
            <li>• Stor etterspørsel i norsk energi, havbruk, forsvar, film og bygg.</li>
            <li>• Fin kombinasjon av praktisk arbeid ute og digital analyse inne.</li>
            <li>• Både yrkesfag (fagbrev) og studiespesialisering (ingeniør) gir gode muligheter.</li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm pb-3 border-b border-slate-100">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kort oppsummert: Minus</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li>• Norsk vind, regn og kulde stopper mange flydager og svekker batteriene.</li>
            <li>• Strenge regler fra Luftfartstilsynet og mange forbudssoner.</li>
            <li>• Mye mer planlegging, sjekklister og databehandling enn ren flyging.</li>
            <li>• Høyt ansvar for dyrt utstyr og sikkerhet i lufta.</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 4 Concrete Next Steps */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
            4 konkrete steg for deg i 10. trinn
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
            {NEXT_STEPS.map((item) => (
              <div key={item.step} className="space-y-1">
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {item.step}.
                </span>
                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Classroom Reflection Poll */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Hurtigavstemning i klassen
              </h3>
              {selectedVote && (
                <button
                  type="button"
                  onClick={() => {
                    setVotes(Object.fromEntries(INITIAL_POLL.map((o) => [o.id, o.initialVotes])));
                    setSelectedVote(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Nullstill</span>
                </button>
              )}
            </div>
            <p className="text-xs text-slate-600 mt-2 mb-4">
              Hva tenker du etter denne presentasjonen? Klikk på ditt svar:
            </p>

            <div className="space-y-2.5">
              {INITIAL_POLL.map((option) => {
                const count = votes[option.id] ?? 0;
                const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isSelected = selectedVote === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleVote(option.id)}
                    className={`w-full text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-700 bg-sky-50'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-900">
                      <span>{option.label}</span>
                      <span className="font-mono tabular-nums text-slate-600">{pct} %</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isSelected ? 'bg-sky-700' : 'bg-slate-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 mt-4 font-mono tabular-nums">
            Totalt {totalVotes} registrerte stemmer i økten
          </p>
        </div>
      </div>
    </div>
  );
}
