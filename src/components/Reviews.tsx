import { ExternalLink, Quote, ShieldCheck, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, REVIEWS } from '../data/clinicData';

export function Reviews() {
  const { lang, isRtl } = useApp();

  const copy = {
    eyebrow: {
      ar: 'آراء مرضانا',
      en: 'PATIENT TESTIMONIALS',
    },
    title: {
      ar: 'ثقة مرضانا هي أكبر نجاح لينا',
      en: 'Our Patients’ Trust Is Our Greatest Success',
    },
    subtitle: {
      ar: 'نحرص على تقديم تجربة طبية متميزة تجمع بين الخبرة والاهتمام بكل التفاصيل.',
      en: 'We provide an exceptional clinical experience shaped by expertise and attention to every detail.',
    },
    ratingLabel: {
      ar: 'تقييم العيادة على جوجل',
      en: 'Google rating',
    },
    starsAria: (rating: number) =>
      lang === 'ar'
        ? `تقييم ${rating} من 5 نجوم`
        : `Rated ${rating} out of 5 stars`,
    verified: {
      ar: 'تقييم موثق',
      en: 'Verified review',
    },
    googleCta: {
      ar: 'عرض المزيد على جوجل',
      en: 'View More on Google',
    },
  };

  const firstRow = REVIEWS.filter((_, index) => index % 2 === 0);
  const secondRow = REVIEWS.filter((_, index) => index % 2 === 1);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-y border-line bg-surface-subtle/55 py-20 text-ink sm:py-24"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <header className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
              {copy.eyebrow[lang]}
            </p>
            <div className="mt-5 flex items-start gap-4">
              <Quote
                className="mt-1 h-8 w-8 shrink-0 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <h2
                  id="reviews-heading"
                  className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-[3.25rem]"
                >
                  {copy.title[lang]}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {copy.subtitle[lang]}
                </p>
              </div>
            </div>
          </header>

          <aside className="lg:col-span-5 lg:ps-6" aria-label={copy.ratingLabel[lang]}>
            <div className="max-w-md rounded-[18px] border border-line bg-surface-elevated px-6 py-6 shadow-[var(--shadow-card)] lg:ms-auto">
              <p className="text-xs font-semibold text-ink-muted">
                {copy.ratingLabel[lang]}
              </p>
              <div className="mt-3 flex items-end justify-between gap-4">
                <div>
                  <span className="text-5xl font-extrabold leading-none tracking-tight text-ink">
                    {CLINIC_INFO.rating}
                  </span>
                  <span className="ms-2 text-sm font-semibold text-ink-muted">/ 5</span>
                </div>
                <div
                  className="mb-1 flex items-center gap-1"
                  role="img"
                  aria-label={copy.starsAria(Number(CLINIC_INFO.rating))}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-accent text-accent"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                {lang === 'ar'
                  ? 'تقييم موثق منشور على خرائط جوجل.'
                  : 'Verified rating published on Google Maps.'}
              </p>
            </div>
          </aside>
        </div>

        <div className="drift-wall mt-12 space-y-5 sm:mt-16 lg:mt-20" dir="ltr">
          {[firstRow, secondRow].map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="drift-track-wrap py-3 -my-3 overflow-visible"
            >
              <div
                className={`drift-track flex w-max items-stretch gap-5 overflow-visible ${rowIndex === 0 ? 'drift-track-forward' : 'drift-track-reverse'}`}
              >
                {[0, 1].map((copyIndex) => (
                  <div key={copyIndex} className="flex shrink-0 gap-5" aria-hidden={copyIndex === 1}>
                    {row.map((review) => (
                      <article
                        key={`${copyIndex}-${review.id}`}
                        className="relative z-0 flex h-[250px] w-[300px] flex-col justify-between rounded-[18px] border border-line bg-surface-elevated p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow,filter] duration-420 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center sm:w-[360px]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4" dir={isRtl ? 'rtl' : 'ltr'}>
                            <div
                              className="flex items-center gap-1"
                              role="img"
                              aria-label={copy.starsAria(review.rating)}
                            >
                              {Array.from({ length: 5 }).map((_, starIndex) => (
                                <Star
                                  key={starIndex}
                                  className="h-4 w-4 fill-accent text-accent"
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            {review.verified && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                                <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
                                {copy.verified[lang]}
                              </span>
                            )}
                          </div>
                          <blockquote
                            dir={isRtl ? 'rtl' : 'ltr'}
                            className="mt-5 line-clamp-5 text-sm leading-[1.75] text-ink-secondary [unicode-bidi:plaintext]"
                          >
                            {review.text[lang]}
                          </blockquote>
                        </div>
                        <footer className="flex items-end justify-between gap-3 border-t border-line pt-4" dir={isRtl ? 'rtl' : 'ltr'}>
                          <div>
                            <p className="font-bold text-ink">{review.author[lang]}</p>
                            <p className="mt-1 text-xs text-ink-muted">{review.date[lang]}</p>
                          </div>
                          <p className="max-w-[40%] text-end text-xs font-semibold leading-relaxed text-ink-muted">
                            {review.treatment[lang]}
                          </p>
                        </footer>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <a
            href={CLINIC_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-brand"
          >
            <span>{copy.googleCta[lang]}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
