import { ArrowRight, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSlideProps {
  onStart: () => void;
  onJumpToVgs: () => void;
}

const KEY_METRICS = [
  { value: '15 000+', label: 'Registrerte droneoperatører i Norge' },
  { value: '16 år', label: 'Aldersgrense for eget A1/A3-sertifikat' },
  { value: '4 linjer', label: 'Utdanningsprogram på VGS som leder dit' },
  { value: '1. mars', label: 'Søknadsfrist til videregående på Vigo' },
];

export function HeroSlide({ onStart, onJumpToVgs }: HeroSlideProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <p className="text-xs font-medium text-slate-500">
              Åpen dag på videregående · For deg i 10. trinn
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.12]">
              Fremtiden flyr uten pilot. Skal du være med på bakken?
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Snart skal du velge utdanningsprogram på videregående skole. Droner er ikke bare
              kule kameraer på TikTok — de brukes hver dag til livredning, grønn energi og
              avansert teknologi i Norge. Her får du både alle fordelene, alle ulempene og hvilke
              fag på VGS som åpner døra.
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
            >
              <span>Start presentasjonen</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onJumpToVgs}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-slate-600" aria-hidden="true" />
              <span>Hopp til VGS-veier</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px] lg:min-h-[380px]">
          <ImageWithFallback
            src="/src/assets/images/hero_norway_drone_1796196680424.jpg"
            alt="Profesjonell multirotor-drone som flyr over en norsk fjord og snødekte fjell"
            caption="Industridrone i norsk kystklima — kombinasjonen av elektronikk, fysikk og presis styring."
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KEY_METRICS.map((item) => (
          <div
            key={item.label}
            className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex flex-col justify-between"
          >
            <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {item.value}
            </span>
            <span className="text-sm text-slate-600 mt-1">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
