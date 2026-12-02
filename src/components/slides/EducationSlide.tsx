import { useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { COMPASS_QUESTIONS, VGS_PATHWAYS } from '../../data/presentationData';
import { ImageWithFallback } from './ImageWithFallback';

export function EducationSlide() {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(VGS_PATHWAYS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const activePathway =
    VGS_PATHWAYS.find((p) => p.id === selectedPathwayId) ?? VGS_PATHWAYS[0];

  const answeredCount = Object.keys(answers).length;
  const isCompassComplete = answeredCount === COMPASS_QUESTIONS.length;

  const recommendedPathway = (() => {
    if (!isCompassComplete) return null;
    const tally: Record<string, number> = {};
    Object.values(answers).forEach((pid) => {
      tally[pid] = (tally[pid] ?? 0) + 1;
    });
    const bestId = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0];
    return VGS_PATHWAYS.find((p) => p.id === bestId) ?? VGS_PATHWAYS[0];
  })();

  const handleAnswer = (qId: string, pathwayId: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: pathwayId }));
    setSelectedPathwayId(pathwayId);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">07 · Utdanningsvalg etter 10. trinn</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Hvordan velger du på videregående (VGS)?
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Det finnes fire ulike veier på VGS som alle kan gi deg jobb med droner — enten du liker
          praktisk verksted eller realfag.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: VGS Pathways selector */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg mb-5">
              {VGS_PATHWAYS.map((pathway) => {
                const selected = pathway.id === activePathway.id;
                return (
                  <button
                    key={pathway.id}
                    type="button"
                    onClick={() => setSelectedPathwayId(pathway.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {pathway.program.split(' (')[0]}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium text-sky-700">
                {activePathway.type} · {activePathway.vg2Vg3}
              </p>
              <h3 className="text-2xl font-bold text-slate-900">{activePathway.program}</h3>
              <p className="text-base text-slate-700 leading-relaxed">
                {activePathway.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs font-medium text-slate-500">Typisk dronerolle</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {activePathway.droneRole}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Viktige fag</p>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">
                    {activePathway.subjects}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-slate-200 h-48">
            <ImageWithFallback
              src="/src/assets/images/drone_vgs_workshop_1796196682240.jpg"
              alt="Elever som bygger og tester drone på elektroverksted på videregående skole"
              caption="Praktisk arbeid på VGS: lodding, batterisikkerhet og telemetri på samme arbeidsbenk."
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Interactive 3-question Compass */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-bold text-slate-900">
                  Mini-kompass: Hva passer for deg?
                </h3>
              </div>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Nullstill</span>
                </button>
              )}
            </div>

            <div className="space-y-4">
              {COMPASS_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="space-y-2">
                  <p className="text-xs font-semibold text-slate-800">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {q.options.map((opt) => {
                      const chosen = answers[q.id] === opt.pathwayId;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleAnswer(q.id, opt.pathwayId)}
                          className={`px-3 py-2 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                            chosen
                              ? 'bg-sky-700 text-white border-sky-700 font-medium'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200">
            {recommendedPathway ? (
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-4">
                <p className="text-xs font-medium text-sky-800">Ditt beste VGS-forslag</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">
                  {recommendedPathway.program}
                </p>
                <p className="text-xs text-slate-700 mt-1">{recommendedPathway.droneRole}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Svar på alle 3 spørsmålene ({answeredCount} av 3 besvart) for å få et forslag til
                utdanningsprogram.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
