import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { InstagramSlide } from '../../data/curatedMedia';

interface InstagramSpotlightProps {
  slides: InstagramSlide[];
  instagramUrl: string;
  instagramHandle: string;
}

const ROTATE_INTERVAL_MS = 3500;

export default function InstagramSpotlight({
  slides,
  instagramUrl,
  instagramHandle,
}: InstagramSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const count = slides.length;

  useEffect(() => {
    if (count <= 1 || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, isHovered]);

  if (count === 0) return null;

  const current = slides[activeIndex % count];

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <div
      data-testid="instagram-spotlight"
      data-hovered={isHovered ? 'true' : 'false'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-[330px]"
    >
      {/* Navy spotlight halo behind card on hover */}
      <div
        className={`pointer-events-none absolute -inset-3 -z-0 transition-all duration-500 ${
          isHovered
            ? 'bg-[#0B2553]/20 opacity-100 blur-md'
            : 'bg-transparent opacity-0'
        }`}
      />

      <div
        className={`group relative z-10 overflow-hidden border transition-all duration-500 ease-out ${
          isHovered
            ? '-translate-y-1.5 scale-[1.02] border-[#0B2553] bg-[#0B2553] shadow-[0_28px_60px_-12px_rgba(11,37,83,0.58)] ring-2 ring-[#0B2553] ring-offset-4 ring-offset-[#F2F4F7]'
            : 'border-[#BFBFBF] bg-[#FFFFFF] shadow-sm hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#0B2553] hover:bg-[#0B2553] hover:shadow-[0_28px_60px_-12px_rgba(11,37,83,0.58)]'
        }`}
      >
        {/* Photo Viewport */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir ${instagramHandle} no Instagram — ${current.caption}`}
          className="relative block aspect-[9/13] w-full overflow-hidden bg-[#071A3C]"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex % count;
            return (
              <img
                key={`${slide.image}-${idx}`}
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                data-active-slide={isActive ? 'true' : 'false'}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                  isActive
                    ? isHovered
                      ? 'z-10 opacity-100 scale-[1.08] brightness-[1.06] contrast-[1.06]'
                      : 'z-10 opacity-100 scale-100 group-hover:scale-[1.08] group-hover:brightness-[1.06] group-hover:contrast-[1.06]'
                    : 'z-0 opacity-0 scale-[1.04] pointer-events-none'
                }`}
              />
            );
          })}

          {/* Focus vignette + editorial viewfinder corners on hover */}
          <div
            className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-400 ${
              isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 42%, transparent 45%, rgba(11, 37, 83, 0.55) 100%)',
            }}
          />

          {/* Camera focus corner brackets */}
          <div
            className={`pointer-events-none absolute inset-3.5 z-20 transition-all duration-300 ${
              isHovered
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100'
            }`}
          >
            <span className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-white/95" />
            <span className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-white/95" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-white/95" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-white/95" />
          </div>

          {/* Top Instagram pill & counter */}
          <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm transition-colors duration-300 ${
                isHovered
                  ? 'bg-[#FFFFFF] text-[#000000]'
                  : 'bg-[#0B2553]/85 text-[#FFFFFF]'
              }`}
            >
              <Instagram className="h-3 w-3" />
              {instagramHandle}
            </span>
            {count > 1 && (
              <span className="bg-[#0B2553]/85 px-2 py-1 text-[10px] font-bold tracking-[0.16em] text-[#BFBFBF] backdrop-blur-sm">
                {String((activeIndex % count) + 1).padStart(2, '0')}/
                {String(count).padStart(2, '0')}
              </span>
            )}
          </div>

          {/* Prev / Next Controls */}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto anterior do Instagram"
                className="absolute left-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-[#BFBFBF]/40 bg-[#0B2553]/80 text-[#FFFFFF] backdrop-blur-sm transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima foto do Instagram"
                className="absolute right-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-[#BFBFBF]/40 bg-[#0B2553]/80 text-[#FFFFFF] backdrop-blur-sm transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Auto-rotate progress line */}
          {count > 1 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/25">
              <div
                key={`${activeIndex}-${isHovered ? 'p' : 'r'}`}
                className="animate-slide-progress h-full w-full bg-[#BFBFBF]"
                style={{
                  animationDuration: `${ROTATE_INTERVAL_MS}ms`,
                  animationPlayState: isHovered ? 'paused' : 'running',
                }}
              />
            </div>
          )}
        </a>

        {/* Inverted Navy Bottom Bar */}
        <div
          className={`border-t px-4 py-3 transition-colors duration-300 ${
            isHovered
              ? 'border-[#BFBFBF]/30 bg-[#0B2553] text-[#FFFFFF]'
              : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] group-hover:border-[#BFBFBF]/30 group-hover:bg-[#0B2553] group-hover:text-[#FFFFFF]'
          }`}
        >
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2"
          >
            <div className="min-w-0 flex-1">
              <span
                className={`block truncate text-[10px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isHovered
                    ? 'text-[#BFBFBF]'
                    : 'text-[#000000] group-hover:text-[#BFBFBF]'
                }`}
              >
                {instagramHandle}
              </span>
              <span
                className={`mt-0.5 block truncate text-xs font-semibold transition-colors duration-300 ${
                  isHovered
                    ? 'text-[#FFFFFF]'
                    : 'text-[#000000] group-hover:text-[#FFFFFF]'
                }`}
              >
                {current.caption}
              </span>
            </div>
            <ExternalLink
              className={`h-4 w-4 shrink-0 transition-colors duration-300 ${
                isHovered
                  ? 'text-[#BFBFBF]'
                  : 'text-[#000000] group-hover:text-[#BFBFBF]'
              }`}
            />
          </a>

          {/* Clickable Dots */}
          {count > 1 && (
            <div
              className="mt-2.5 flex items-center gap-1.5"
              role="tablist"
              aria-label={`Fotos de ${instagramHandle}`}
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex % count;
                return (
                  <button
                    key={`ig-dot-${slide.image}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver foto ${idx + 1} do Instagram: ${slide.caption}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    className={`h-1.5 transition-all duration-300 ${
                      isActive
                        ? isHovered
                          ? 'w-6 bg-[#FFFFFF]'
                          : 'w-6 bg-[#0B2553] group-hover:bg-[#FFFFFF]'
                        : isHovered
                          ? 'w-1.5 bg-[#BFBFBF]/50 hover:bg-[#FFFFFF]'
                          : 'w-1.5 bg-[#BFBFBF] hover:bg-[#0B2553] group-hover:bg-[#BFBFBF]/50'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
