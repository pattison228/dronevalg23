import { X } from 'lucide-react';
import { SLIDES } from '../../data/presentationData';

interface OverviewModalProps {
  isOpen: boolean;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function OverviewModal({
  isOpen,
  currentSlide,
  onSelectSlide,
  onClose,
}: OverviewModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">Alle 8 lysbilder</p>
            <h2 id="overview-title" className="text-xl font-bold text-slate-900 mt-0.5">
              Presentasjonsoversikt
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Lukk oversikt"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
          {SLIDES.map((slide, index) => {
            const active = index === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(index);
                  onClose();
                }}
                className={`text-left rounded-xl border p-4 transition-colors cursor-pointer flex flex-col justify-between min-h-[120px] ${
                  active
                    ? 'border-sky-700 bg-sky-50'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-400 hover:bg-white'
                }`}
              >
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {String(slide.id).padStart(2, '0')} / 08
                </span>
                <div className="mt-3">
                  <p className="text-xs text-slate-500">{slide.shortTitle}</p>
                  <p className="text-sm font-bold text-slate-900 leading-snug mt-0.5">
                    {slide.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
