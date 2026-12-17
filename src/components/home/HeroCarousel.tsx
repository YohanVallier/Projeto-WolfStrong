import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { HeroSlide } from '../../data/curatedMedia';

interface HeroCarouselProps {
  mainSlides: HeroSlide[];
  topRightSlides: HeroSlide[];
  bottomRightSlides: HeroSlide[];
}

const MAIN_INTERVAL_MS = 3500;
const TOP_RIGHT_INTERVAL_MS = 4200;
const BOTTOM_RIGHT_INTERVAL_MS = 4800;

interface SmallHeroFrameProps {
  slides: HeroSlide[];
  intervalMs: number;
  label: string;
}

function SmallHeroFrame({ slides, intervalMs, label }: SmallHeroFrameProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = slides.length;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [count, intervalMs, isPaused]);

  if (count === 0) return null;

  const current = slides[activeIndex % count];

  return (
    <div
      className="group relative flex flex-1 flex-col overflow-hidden border border-[#BFBFBF] bg-[#FFFFFF] transition-colors duration-300 hover:border-[#0B2553]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <Link
        to={current.to}
        aria-label={`${label}: ${current.title}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#F2F4F7]"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex % count;
          return (
            <img
              key={`${slide.image}-${idx}`}
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                isActive
                  ? 'z-10 opacity-100 scale-100 group-hover:scale-[1.04]'
                  : 'z-0 opacity-0 scale-[1.06] pointer-events-none'
              }`}
            />
          );
        })}

        {/* Subtle progress strip at bottom of image */}
        {count > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-[#0B2553]/15">
            <div
              key={`${activeIndex}-${isPaused ? 'p' : 'r'}`}
              className="animate-slide-progress h-full w-full bg-[#0B2553]"
              style={{
                animationDuration: `${intervalMs}ms`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            />
          </div>
        )}
      </Link>

      <div className="flex items-center justify-between gap-2 border-t border-[#BFBFBF] bg-[#FFFFFF] px-3 py-2">
        <Link to={current.to} className="min-w-0 flex-1">
          <span className="block truncate text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
            {current.eyebrow}
          </span>
          <span className="block truncate text-xs font-semibold text-[#000000] group-hover:underline">
            {current.title}
          </span>
        </Link>

        {count > 1 && (
          <div
            className="flex shrink-0 items-center gap-1"
            role="tablist"
            aria-label={`Slides ${label}`}
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex % count;
              return (
                <button
                  key={`dot-${slide.image}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver slide ${idx + 1} de ${label}: ${slide.title}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 transition-all duration-300 ${
                    isActive
                      ? 'w-4 bg-[#0B2553]'
                      : 'w-1.5 bg-[#BFBFBF] hover:bg-[#0B2553]'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function HeroCarousel({
  mainSlides,
  topRightSlides,
  bottomRightSlides,
}: HeroCarouselProps) {
  const [mainIndex, setMainIndex] = useState(0);
  const [isMainPaused, setIsMainPaused] = useState(false);

  const mainCount = mainSlides.length;

  useEffect(() => {
    if (mainCount <= 1 || isMainPaused) return;
    const timer = window.setInterval(() => {
      setMainIndex((prev) => (prev + 1) % mainCount);
    }, MAIN_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [mainCount, isMainPaused]);

  const activeMain = mainSlides[mainIndex % Math.max(mainCount, 1)];

  const handlePrevMain = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mainCount <= 1) return;
    setMainIndex((prev) => (prev - 1 + mainCount) % mainCount);
  };

  const handleNextMain = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mainCount <= 1) return;
    setMainIndex((prev) => (prev + 1) % mainCount);
  };

  return (
    <div
      className="grid grid-cols-12 items-stretch gap-3 sm:gap-4"
      data-testid="hero-carousel"
    >
      {/* Left Main Editorial Frame */}
      {activeMain && (
        <div
          className="group relative col-span-7 flex h-full flex-col overflow-hidden border border-[#BFBFBF] bg-[#FFFFFF] transition-colors duration-300 hover:border-[#0B2553]"
          onMouseEnter={() => setIsMainPaused(true)}
          onMouseLeave={() => setIsMainPaused(false)}
          onFocus={() => setIsMainPaused(true)}
          onBlur={() => setIsMainPaused(false)}
        >
          <div className="relative min-h-[340px] w-full flex-1 overflow-hidden bg-[#F2F4F7] sm:min-h-[420px]">
            <Link
              to={activeMain.to}
              aria-label={`Destaque principal: ${activeMain.title}`}
              className="block h-full w-full"
            >
              {mainSlides.map((slide, idx) => {
                const isActive = idx === mainIndex % mainCount;
                return (
                  <img
                    key={`${slide.image}-${idx}`}
                    src={slide.image}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    data-active-slide={isActive ? 'true' : 'false'}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                      isActive
                        ? 'z-10 opacity-100 scale-100 group-hover:scale-[1.03]'
                        : 'z-0 opacity-0 scale-[1.05] pointer-events-none'
                    }`}
                  />
                );
              })}
            </Link>

            {/* Top slide badge / counter */}
            {mainCount > 1 && (
              <div className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-1.5 border border-[#BFBFBF]/40 bg-[#0B2553]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#BFBFBF]" />
                {String((mainIndex % mainCount) + 1).padStart(2, '0')} /{' '}
                {String(mainCount).padStart(2, '0')}
              </div>
            )}

            {/* Prev / Next Controls on main frame */}
            {mainCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevMain}
                  aria-label="Foto anterior do destaque principal"
                  className="absolute left-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF]/90 text-[#000000] opacity-90 shadow-sm backdrop-blur-sm transition-all hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-[#FFFFFF] group-hover:opacity-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMain}
                  aria-label="Próxima foto do destaque principal"
                  className="absolute right-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF]/90 text-[#000000] opacity-90 shadow-sm backdrop-blur-sm transition-all hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-[#FFFFFF] group-hover:opacity-100"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {/* Animated progress bar */}
            {mainCount > 1 && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-[#0B2553]/20">
                <div
                  key={`${mainIndex}-${isMainPaused ? 'p' : 'r'}`}
                  className="animate-slide-progress h-full w-full bg-[#0B2553]"
                  style={{
                    animationDuration: `${MAIN_INTERVAL_MS}ms`,
                    animationPlayState: isMainPaused ? 'paused' : 'running',
                  }}
                />
              </div>
            )}
          </div>

          {/* Dynamic Caption Footer + Dots */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#BFBFBF] bg-[#FFFFFF] px-3.5 py-2.5">
            <Link to={activeMain.to} className="min-w-0 flex-1">
              <span className="block truncate text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
                {activeMain.eyebrow}
              </span>
              <span className="block truncate text-xs font-semibold text-[#000000] group-hover:underline">
                {activeMain.title}
              </span>
            </Link>

            {mainCount > 1 && (
              <div
                className="flex shrink-0 items-center gap-1.5"
                role="tablist"
                aria-label="Slides do destaque principal"
              >
                {mainSlides.map((slide, idx) => {
                  const isActive = idx === mainIndex % mainCount;
                  return (
                    <button
                      key={`main-dot-${slide.image}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver destaque ${idx + 1}: ${slide.title}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMainIndex(idx);
                      }}
                      className={`h-1.5 transition-all duration-300 ${
                        isActive
                          ? 'w-5 bg-[#0B2553]'
                          : 'w-1.5 bg-[#BFBFBF] hover:bg-[#0B2553]'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Right Stacked Editorial Frames */}
      <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
        <SmallHeroFrame
          slides={topRightSlides}
          intervalMs={TOP_RIGHT_INTERVAL_MS}
          label="Destaque Feminino"
        />
        <SmallHeroFrame
          slides={bottomRightSlides}
          intervalMs={BOTTOM_RIGHT_INTERVAL_MS}
          label="Destaque Masculino"
        />
      </div>
    </div>
  );
}
