import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const GALLERY_IMAGES = Array.from({ length: 16 }, (_, index) => {
  const number = index + 1;
  const ratios = ['4 / 5', '3 / 4', '5 / 6', '4 / 5', '3 / 4', '5 / 7', '4 / 5', '3 / 4'];
  const positions = ['50% 35%', '50% 28%', '50% 40%', '50% 32%', '50% 38%', '50% 30%', '50% 36%', '50% 34%'];

  return {
    id: `kids-${number}`,
    src: `/kids/${encodeURIComponent(`كيدز ${number}`).replace(/%20/g, '%20')}.webp`,
    ratio: ratios[index % ratios.length],
    objectPosition: positions[index % positions.length],
    alt: {
      ar: `صورة لطفل في عيادة الأسنان ${number}`,
      en: `Child dental care photo ${number}`,
    },
  };
});

export function ChildrenGallery({ standalone = false }: { standalone?: boolean }) {
  const { lang, navigateTo } = useApp();
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(() => new Set());

  const displayedImages = standalone ? GALLERY_IMAGES : GALLERY_IMAGES.slice(0, 3);
  const activeImage = activeImageIndex === null ? null : displayedImages[activeImageIndex];

  const moveLightbox = (direction: -1 | 1) => {
    setActiveImageIndex((current) => {
      if (current === null) return null;
      return (current + direction + displayedImages.length) % displayedImages.length;
    });
  };

  useEffect(() => {
    if (activeImageIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveImageIndex(null);
      if (event.key === 'ArrowRight') moveLightbox(1);
      if (event.key === 'ArrowLeft') moveLightbox(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImageIndex, displayedImages.length]);

  const markImageLoaded = (imageId: string) => {
    setLoadedImages((current) => {
      if (current.has(imageId)) return current;
      const next = new Set(current);
      next.add(imageId);
      return next;
    });
  };

  return (
    <section
      id="children-gallery"
      aria-labelledby="children-gallery-heading"
      className={`border-y border-line bg-surface-subtle/55 py-16 sm:py-20 ${standalone ? 'border-t-0' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'رعاية خاصة للأطفال' : 'Gentle Pediatric Care'}
            </p>
            <h2
              id="children-gallery-heading"
              className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl"
            >
              {lang === 'ar' ? 'معرض الأطفال' : 'Children Gallery'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {lang === 'ar'
                ? 'لحظات هادئة ومريحة لعيادة تهتم براحة الأطفال وابتسامتهم.'
                : 'Calm, comfortable moments for children and their smiles.'}
            </p>
          </div>
        )}

        <div
          className={`columns-1 gap-3 sm:columns-2 sm:gap-5 lg:columns-3 ${standalone ? '' : 'mt-10'}`}
        >
          {displayedImages.map((image, index) => {
            const isLoaded = loadedImages.has(image.id);

            return (
              <article
                key={image.id}
                className="group mb-3 w-full break-inside-avoid sm:mb-5"
              >
                <button
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  className="relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-surface-subtle text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  style={{ aspectRatio: image.ratio }}
                  aria-label={image.alt[lang]}
                >
                  <img
                    src={image.src}
                    alt={image.alt[lang]}
                    loading="lazy"
                    onLoad={() => markImageLoaded(image.id)}
                    style={{ objectPosition: image.objectPosition }}
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                  />
                  <span
    
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>
              </article>
            );
          })}
        </div>

        {!standalone && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigateTo('children')}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-brand/35 bg-brand px-6 text-sm font-extrabold text-[#111313] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-brand-mint hover:bg-brand-mint"
            >
              {lang === 'ar' ? 'جميع صور الأطفال' : 'All Children Photos'}
            </button>
          </div>
        )}
      </div>

      {activeImage && activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt[lang]}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111313]/94 p-4 backdrop-blur-md"
          onClick={() => setActiveImageIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveImageIndex(null)}
            className="absolute end-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/40 hover:bg-black/60"
            aria-label={lang === 'ar' ? 'إغلاق الصورة' : 'Close image'}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {displayedImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  moveLightbox(-1);
                }}
                className="absolute start-3 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/40 hover:bg-black/60 sm:start-6"
                aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  moveLightbox(1);
                }}
                className="absolute end-3 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/40 hover:bg-black/60 sm:end-6"
                aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </>
          )}

          <figure className="flex max-h-[88vh] max-w-[92vw] flex-col items-center">
            <img
              src={activeImage.src}
              alt={activeImage.alt[lang]}
              className="max-h-[82vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />
            <figcaption className="mt-3 text-xs font-medium text-white/70" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              {activeImageIndex + 1} / {displayedImages.length}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
