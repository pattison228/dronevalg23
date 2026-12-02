import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SLIDES } from './data/presentationData';
import { HeroSlide } from './components/slides/HeroSlide';
import { AnatomySlide } from './components/slides/AnatomySlide';
import { UseCasesSlide } from './components/slides/UseCasesSlide';
import { ProsSlide } from './components/slides/ProsSlide';
import { ConsSlide } from './components/slides/ConsSlide';
import { SimulatorSlide } from './components/slides/SimulatorSlide';
import { EducationSlide } from './components/slides/EducationSlide';
import { SummarySlide } from './components/slides/SummarySlide';
import { OverviewModal } from './components/slides/OverviewModal';

const NAV_CHAPTERS = [
  { label: 'Introduksjon', slideIndex: 0 },
  { label: 'Teknologi', slideIndex: 1 },
  { label: 'Pluss & Minus', slideIndex: 3 },
  { label: 'Veien på VGS', slideIndex: 6 },
];

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);

  const currentSlide = SLIDES[slideIndex] ?? SLIDES[0];

  const goToSlide = useCallback((index: number) => {
    const bounded = Math.max(0, Math.min(SLIDES.length - 1, index));
    setSlideIndex(bounded);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goPrev = useCallback(() => {
    goToSlide(slideIndex - 1);
  }, [goToSlide, slideIndex]);

  const goNext = useCallback(() => {
    goToSlide(slideIndex + 1);
  }, [goToSlide, slideIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isOverviewOpen) {
        if (event.key === 'Escape') {
          setIsOverviewOpen(false);
        }
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isOverviewOpen]);

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return (
          <HeroSlide
            onStart={() => goToSlide(1)}
            onJumpToVgs={() => goToSlide(6)}
          />
        );
      case 1:
        return <AnatomySlide />;
      case 2:
        return <UseCasesSlide />;
      case 3:
        return <ProsSlide />;
      case 4:
        return <ConsSlide />;
      case 5:
        return <SimulatorSlide />;
      case 6:
        return <EducationSlide />;
      case 7:
        return <SummarySlide />;
      default:
        return (
          <HeroSlide
            onStart={() => goToSlide(1)}
            onJumpToVgs={() => goToSlide(6)}
          />
        );
    }
  };

  const progressPercent = Math.round(((slideIndex + 1) / SLIDES.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: strict 3-zone contract */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Dronevalg VGS
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_CHAPTERS.map((item) => {
              const isActive =
                (item.slideIndex === 0 && slideIndex === 0) ||
                (item.slideIndex === 1 && (slideIndex === 1 || slideIndex === 2)) ||
                (item.slideIndex === 3 && (slideIndex === 3 || slideIndex === 4 || slideIndex === 5)) ||
                (item.slideIndex === 6 && (slideIndex === 6 || slideIndex === 7));

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goToSlide(item.slideIndex)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-slate-900 border-sky-700'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Alle lysbilder</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-8 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentSlide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label={currentSlide.title}
          >
            {renderSlide()}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Optional Presenter Notes Drawer */}
      {showNotes && (
        <aside className="max-w-[1200px] w-full mx-auto px-6 pb-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <p className="text-xs font-semibold text-sky-700">
                Talepunkter for deg som presenterer · Lysbilde {currentSlide.id}
              </p>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Lukk
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{currentSlide.speakerNotes}</p>
          </div>
        </aside>
      )}

      {/* Presentation Footer Controller */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap shrink-0">
              {String(slideIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <div className="w-28 sm:w-40 h-1.5 bg-slate-200 rounded-full overflow-hidden shrink-0">
              <div
                className="h-full bg-sky-700 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-600 truncate">
              {currentSlide.shortTitle} · Bruk piltastene ← / →
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              aria-pressed={showNotes}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showNotes
                  ? 'bg-sky-50 border-sky-300 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Talepunkter</span>
            </button>

            <button
              type="button"
              onClick={goPrev}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Forrige</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={slideIndex === SLIDES.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Neste</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      <OverviewModal
        isOpen={isOverviewOpen}
        currentSlide={slideIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />
    </div>
  );
}
