import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldX } from 'lucide-react';
import { MYTH_ITEMS } from '../../data/presentationData';

type PayloadOption = {
  id: string;
  label: string;
  weightGrams: number;
  drainMultiplier: number;
};

const PAYLOADS: PayloadOption[] = [
  { id: 'light', label: 'Lett fotokamera (250 g)', weightGrams: 250, drainMultiplier: 1.0 },
  { id: 'thermal', label: 'Termisk kamera (800 g)', weightGrams: 800, drainMultiplier: 1.18 },
  { id: 'lidar', label: 'Tung LiDAR-skanner (1 800 g)', weightGrams: 1800, drainMultiplier: 1.42 },
];

export function SimulatorSlide() {
  const [windMs, setWindMs] = useState<number>(6);
  const [tempC, setTempC] = useState<number>(4);
  const [payloadId, setPayloadId] = useState<string>('thermal');
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({
    gaming: true,
  });

  const payload = PAYLOADS.find((p) => p.id === payloadId) ?? PAYLOADS[0];

  const sim = useMemo(() => {
    const baseFlightMin = 40;
    const coldPenaltyPct = tempC < 10 ? Math.min(45, Math.round((10 - tempC) * 1.4)) : 0;
    const windPenaltyPct = windMs > 4 ? Math.round((windMs - 4) * 2.4) : 0;
    const tempFactor = 1 - coldPenaltyPct / 100;
    const windFactor = 1 - windPenaltyPct / 100;

    const rawMinutes = (baseFlightMin * tempFactor * windFactor) / payload.drainMultiplier;
    const flightMinutes = Math.max(4, Math.round(rawMinutes));
    const maxSafeRangeKm = Number(Math.max(0.3, (flightMinutes / 40) * 3.2).toFixed(1));

    let status: 'nominal' | 'caution' | 'grounded' = 'nominal';
    let statusLabel = 'KLAR FOR OPPDRAG';
    let statusDetail = 'Gode marginer. Trygg flytid og stabil kontroll.';

    if (windMs >= 13 || tempC <= -12 || flightMinutes <= 12) {
      status = 'grounded';
      statusLabel = 'FLYFORBUD — FOR HØY RISIKO';
      statusDetail =
        'For sterk vind eller ekstrem kulde. Høy fare for batterikutt eller tap av kontroll.';
    } else if (windMs >= 9 || tempC <= 0 || flightMinutes <= 22) {
      status = 'caution';
      statusLabel = 'BEGRENSET FLYTID — TA MED RESERVE';
      statusDetail =
        'Mulig å fly, men kort batteritid. Ha varme reservebatterier og land med god margin.';
    }

    return {
      coldPenaltyPct,
      flightMinutes,
      maxSafeRangeKm,
      status,
      statusLabel,
      statusDetail,
    };
  }, [windMs, tempC, payload]);

  const toggleMyth = (id: string) => {
    setRevealedMyths((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetSim = () => {
    setWindMs(6);
    setTempC(4);
    setPayloadId('thermal');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">06 · Interaktivt laboratorium</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Tåler dronen norsk vær? Og hva er myte vs. virkelighet?
          </h2>
        </div>
        <button
          type="button"
          onClick={resetSim}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Nullstill simulator</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Weather & Payload Simulator */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                Oppdragssimulator: Vind, kulde og vekt
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Dra i glidebryterne for å se hvordan norsk klima påvirker en industridrone.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="wind-slider" className="font-medium text-slate-800">
                    Vindstyrke
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {windMs} m/s
                  </span>
                </div>
                <input
                  id="wind-slider"
                  type="range"
                  min={0}
                  max={18}
                  step={1}
                  value={windMs}
                  onChange={(e) => setWindMs(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                  <span>0 m/s (Stille)</span>
                  <span>9 m/s (Frisk bris)</span>
                  <span>18 m/s (Sterk kuling)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="temp-slider" className="font-medium text-slate-800">
                    Utetemperatur
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {tempC} °C
                  </span>
                </div>
                <input
                  id="temp-slider"
                  type="range"
                  min={-15}
                  max={25}
                  step={1}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                  <span>–15 °C (Vinterfjell)</span>
                  <span>+5 °C (Kystvær)</span>
                  <span>+25 °C (Sommer)</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-800 mb-2">Nyttelast under dronen</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PAYLOADS.map((option) => {
                    const selected = option.id === payload.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPayloadId(option.id)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sky-700 text-white border-sky-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="text-xs text-slate-500 block">Estimert flytid</span>
                <span className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {sim.flightMinutes} min
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="text-xs text-slate-500 block">Kuldetap batteri</span>
                <span className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  –{sim.coldPenaltyPct} %
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="text-xs text-slate-500 block">Sikker radius</span>
                <span className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {sim.maxSafeRangeKm} km
                </span>
              </div>
            </div>

            <div
              className={`rounded-lg border p-3.5 flex items-start gap-3 ${
                sim.status === 'nominal'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : sim.status === 'caution'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              {sim.status === 'nominal' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : sim.status === 'caution' ? (
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <ShieldX className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className="font-mono text-xs font-bold tracking-wide">{sim.statusLabel}</p>
                <p className="text-xs mt-0.5 opacity-90">{sim.statusDetail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Myth vs Reality */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                Myte vs. Virkelighet — klikk for å sjekke
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Fire vanlige påstander fra ungdomsskolen — stemmer de egentlig?
              </p>
            </div>

            <div className="space-y-3">
              {MYTH_ITEMS.map((item) => {
                const isOpen = !!revealedMyths[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleMyth(item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left border border-slate-200 rounded-lg p-4 hover:border-sky-400 transition-colors cursor-pointer bg-slate-50/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900">{item.myth}</p>
                      <span className="text-xs font-medium text-sky-700 whitespace-nowrap shrink-0">
                        {isOpen ? 'Skjul svar' : 'Se fakta'}
                      </span>
                    </div>
                    {isOpen && (
                      <p className="text-sm text-slate-700 leading-relaxed mt-2.5 pt-2.5 border-t border-slate-200">
                        {item.reality}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
