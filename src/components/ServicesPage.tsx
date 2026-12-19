import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import {
  CLINIC_INFO,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/clinicData';
import { getServiceImage } from '../data/imageManifest';

export function ServicesPage() {
  const { lang, isRtl, navigateTo, selectServiceAndBook } = useApp();
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const countByCategory = (categoryId: ServiceCategoryId) =>
    categoryId === 'all'
      ? SERVICES.length
      : SERVICES.filter((s) => s.category === categoryId).length;

  return (
    <div className="bg-surface">
      {/* Page Hero Header */}
      <section className="relative overflow-hidden border-b border-line bg-surface-subtle/50 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 end-0 h-72 w-72 rounded-full bg-[var(--accent)]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back to Home Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-xs font-bold text-ink-muted">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-brand transition-colors hover:bg-brand-soft"
            >
              <BackArrow className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-ink">
              {lang === 'ar' ? 'جميع الخدمات' : 'All Services'}
            </span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 text-xs font-bold text-[var(--success)] shadow-xs dark:text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? '10 تخصصات طبية وتجميلية متكاملة'
                  : '10 Specialized Dental Treatments'}
              </span>
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
              {lang === 'ar'
                ? 'جميع خدمات عيادة د. محمد ثروت عمارة'
                : 'All Services at Dr. Mohamed Tharwat Dental Care'}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {lang === 'ar'
                ? 'تعرّف على كامل خدماتنا في زراعة وتجميل وتقويم وجراحة الأسنان بأحدث التقنيات الطبية، واحجز خدمتك مباشرة بنقرة واحدة.'
                : 'Explore our full range of dental implants, aesthetics, orthodontics, prosthetics, and oral care—book any treatment directly with one click.'}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label={
              lang === 'ar'
                ? 'تصفية الخدمات حسب التخصص'
                : 'Filter services by specialty'
            }
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count = countByCategory(category.id);

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] sm:text-sm ${
                    isActive
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-white shadow-xs dark:border-[var(--accent)] dark:bg-[var(--accent)] dark:text-[#11191B]'
                      : 'border-line bg-surface-elevated text-ink-secondary hover:border-line-strong hover:text-ink'
                  }`}
                >
                  <span>{category.label[lang]}</span>
                  <span
                    className={`tabular-nums-data rounded-full px-2 py-0.5 text-xs ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-[#11191B]/20 dark:text-[#11191B]'
                        : 'bg-surface-subtle text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Services Grid */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const imageSrc = getServiceImage(service.imageKey);

              return (
                <article
                  key={service.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectServiceAndBook(service.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      selectServiceAndBook(service.id);
                    }
                  }}
                  aria-label={`${service.title[lang]} — ${lang === 'ar' ? 'احجز هذه الخدمة' : 'Book this service'}`}
                  className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border border-[#303936] bg-[#171B19] p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#AEBBA3]/70 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AEBBA3] sm:p-8"
                >
                  <img
                    src={imageSrc}
                    alt={`${service.title[lang]} — ${CLINIC_INFO.clinicName[lang]}`}
                    draggable={false}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111313]/88 via-[#171B19]/45 to-[#111313]/94 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#303936]/0 transition-colors duration-500 group-hover:bg-[#303936]/45"
                  />

                  <div className="relative z-10 text-center">
                    <h2 className="text-xl font-extrabold leading-tight text-[#F2F0E8] transition-colors duration-200 group-hover:text-[#AEBBA3] sm:text-2xl">
                      {service.title[lang]}
                    </h2>
                  </div>

                  <div className="relative z-10 mt-auto pt-8 text-center">
                    <p className="mx-auto max-w-[19rem] text-sm font-medium leading-[1.75] text-[#F2F0E8]/90">
                      {service.shortDesc[lang]}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#AEBBA3] opacity-85 transition-opacity duration-200 group-hover:opacity-100">
                      <span>
                        {lang === 'ar' ? 'احجز هذه الخدمة' : 'Book This Service'}
                      </span>
                      <DirectionalArrow
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Consultation CTA Card */}
          <div className="mt-14 rounded-3xl border border-line bg-[var(--primary)] px-6 py-10 text-center text-white shadow-lg dark:bg-[#1A2528] sm:px-10">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {lang === 'ar'
                ? 'غير متأكد من العلاج الأنسب لحالتك؟'
                : 'Not sure which treatment fits your case best?'}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {lang === 'ar'
                ? 'احجز جلسة فحص وتشخيص شامل مع د. محمد ثروت عمارة لوضع خطة علاج واضحة ومناسبة لك.'
                : 'Book a comprehensive consultation with Dr. Mohamed Tharwat Emara for a clear, personalized treatment plan.'}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => selectServiceAndBook('diagnostics')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-extrabold text-[#11191B] shadow-sm transition-[transform,background-color] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}
                </span>
              </button>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <FaWhatsapp className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'استفسر عبر واتساب' : 'Ask via WhatsApp'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
