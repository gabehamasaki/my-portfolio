import { useCallback, useEffect, useState, type ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from 'hamasakis-ui/button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface AutoCarouselProps {
  itemCount: number;
  slidesPerView?: 1 | 2 | 3;
  intervalMs?: number;
  autoplayEnabled: boolean;
  children: ReactNode;
}

export function AutoCarousel({
  itemCount,
  slidesPerView = 1,
  intervalMs = 6000,
  autoplayEnabled,
  children,
}: AutoCarouselProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: itemCount > 1, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !autoplayEnabled || prefersReducedMotion || isPaused || itemCount <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [autoplayEnabled, emblaApi, intervalMs, isPaused, itemCount, prefersReducedMotion]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {children}
        </div>
      </div>

      {itemCount > 1 && (
        <>
          <Button icon onClick={scrollPrev} className="absolute left-0 top-1/2 z-10 -translate-y-1/2" aria-label="Previous slide">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button icon onClick={scrollNext} className="absolute right-0 top-1/2 z-10 -translate-y-1/2" aria-label="Next slide">
            <ChevronRight className="h-5 w-5" />
          </Button>
          <div className="mt-4 flex justify-center gap-1.5">
            {Array.from({ length: itemCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                className={`size-3 cursor-pointer border-2 border-line ${
                  index === selectedIndex ? 'bg-lamp' : 'bg-well hover:bg-bar'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function CarouselSlide({
  slidesPerView = 1,
  children,
}: {
  slidesPerView?: 1 | 2 | 3;
  children: ReactNode;
}) {
  const basis =
    slidesPerView === 3
      ? 'basis-full sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]'
      : slidesPerView === 2
        ? 'basis-full md:basis-[calc((100%-1rem)/2)]'
        : 'basis-full';

  return <div className={`min-w-0 shrink-0 grow-0 ${basis}`}>{children}</div>;
}
