import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
  ScanLine,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CLINIC_INFO,
  DOCTOR_CREDENTIALS,
  SERVICES,
} from '../data/clinicData';
import { CLINIC_IMAGES, getServiceImage } from '../data/imageManifest';
import { AnimatedCounter } from './AnimatedCounter';

export function AboutPage() {
  const { lang, navigateTo } = useApp();
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ctaRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;

    const updateCtaParallax = () => {
      frameId = 0;
      if (prefersReducedMotion) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height))
      );
      const offset = (progress - 0.5) * 26;

      section.style.setProperty('--cta-parallax', `${offset.toFixed(2)}px`);
    };

    const scheduleCtaParallax = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateCtaParallax);
    };

    if (typeof IntersectionObserver === 'undefined') {
      updateCtaParallax();
      window.addEventListener('scroll', scheduleCtaParallax, { passive: true });
      window.addEventListener('resize', scheduleCtaParallax);
      return () => {
        window.removeEventListener('scroll', scheduleCtaParallax);
        window.removeEventListener('resize', scheduleCtaParallax);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('about-cta-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    updateCtaParallax();
    window.addEventListener('scroll', scheduleCtaParallax, { passive: true });
    window.addEventListener('resize', scheduleCtaParallax);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleCtaParallax);
      window.removeEventListener('resize', scheduleCtaParallax);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);
  const selectedServices = SERVICES.filter((service) =>
    ['dental-implants', 'cosmetic', 'orthodontics', 'pediatric'].includes(service.id)
  );

  const philosophy = [
    {
      icon: HeartHandshake,
      title: lang === 'ar' ? 'الاهتمام بالمريض' : 'Patient-First Care',
      text:
        lang === 'ar'
          ? 'نفهم احتياجات كل مريض ونبني خطوات العلاج حوله.'
          : 'We listen to each patient and shape every step around their needs.',
    },
    {
      icon: ShieldCheck,
      title: lang === 'ar' ? 'الأمان والثقة' : 'Safety & Trust',
      text:
        lang === 'ar'
          ? 'نلتزم بمعايير النظافة والتعقيم وسلامة المرضى.'
          : 'We follow strict hygiene, sterilization, and patient-safety protocols.',
    },
    {
      icon: ScanLine,
      title: lang === 'ar' ? 'الدقة والتفاصيل' : 'Precision & Detail',
      text:
        lang === 'ar'
          ? 'نهتم بالتشخيص الدقيق وخطة العلاج والتفاصيل الصغيرة.'
          : 'Careful diagnosis, planning, and attention to every clinical detail.',
    },
    {
      icon: Sparkles,
      title: lang === 'ar' ? 'الراحة والتجربة' : 'Comfort & Experience',
      text:
        lang === 'ar'
          ? 'نوفر بيئة هادئة وتجربة علاجية إيجابية ومطمئنة.'
          : 'A calm environment designed for a positive and reassuring visit.',
    },
  ];

  return (
    <div className="bg-surface text-ink">
      <section className="relative overflow-hidden border-b border-line">
        {/* Full-bleed cover image background */}
        <img
          src={CLINIC_IMAGES.banners[0]}
          alt={lang === 'ar' ? 'عيادة د. محمد ثروت عمارة' : 'Dr. Mohamed Tharwat Dental Clinic'}
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        {/* Dark overlay for readability */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#111313]/72" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111313]/58 via-transparent to-[#111313]/15" />

        {/* Hero content with cutout card design */}
        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center justify-center px-4 py-12 sm:px-6 lg:min-h-[720px] lg:px-8 lg:py-16">
          <div className="relative z-10 w-full max-w-4xl px-6">
            {/* Breadcrumb */}
            <div className="mb-8 flex items-center justify-center gap-2 text-xs font-bold text-[#F2F0E8]/55">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="transition-colors hover:text-[#AEBBA3]"
              >
                {lang === 'ar' ? 'الرئيسية' : 'Home'}
              </button>
              <span aria-hidden="true" className="text-[#AEBBA3]/60">/</span>
              <span className="text-[#AEBBA3]">{lang === 'ar' ? 'من نحن' : 'About Us'}</span>
            </div>

            {/* Cutout card with "من نحن" */}
            <div
              className="relative rounded-[1.5rem] border border-white/10 bg-[#111313]/60 backdrop-blur-xl p-10 sm:p-14 lg:p-20 text-center"
              style={{ boxShadow: '0 24px 48px -12px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.05)' }}
            >
              {/* Subtitle */}
              <p className="inline-flex w-fit items-center gap-2 border-s-2 border-[#AEBBA3] ps-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#AEBBA3] mx-auto">
                {lang === 'ar' ? 'رعاية طبية شخصية' : 'PERSONAL DENTAL CARE'}
              </p>

              {/* Main heading in cutout */}
              <h1
                className="mt-6 text-[clamp(3.5rem,8vw,7rem)] font-extrabold leading-[0.9] text-[#F2F0E8]"
                style={{ textShadow: '0 4px 24px rgba(0,0,0,0.6)' }}
              >
                {lang === 'ar' ? 'من نحن' : 'About Us'}
              </h1>

              {/* Decorative line */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#AEBBA3]/60 to-transparent" aria-hidden="true" />
                <div className="h-px w-px aspect-square bg-[#AEBBA3]/40 rounded-full" aria-hidden="true" />
                <div className="h-px w-24 bg-gradient-to-l from-transparent via-[#AEBBA3]/60 to-transparent" aria-hidden="true" />
              </div>

              {/* Description */}
              <p className="mt-8 max-w-2xl mx-auto text-base leading-[1.9] text-[#F2F0E8]/72 sm:text-lg">
                {lang === 'ar'
                  ? 'نؤمن أن رعاية الأسنان تبدأ بالاستماع لاحتياجاتك، وتستمر بالاهتمام بكل تفصيلة لتمنحك تجربة علاجية تجمع بين الثقة والراحة.'
                  : 'We believe dental care begins by listening to your needs and continues through every detail, creating a treatment experience built on trust and comfort.'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats bar at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-4 sm:px-6 lg:px-8">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8 rtl:divide-x-reverse">
            {[
              { value: '7+', label: lang === 'ar' ? 'سنوات خبرة' : 'Years Experience' },
              { value: '5.0', label: lang === 'ar' ? 'تقييم المرضى' : 'Patient Rating' },
              { value: '7', label: lang === 'ar' ? 'شهادات معتمدة' : 'Accredited Certificates' },
              { value: '100%', label: lang === 'ar' ? 'تعقيم واحترافية' : 'Sterile & Professional' },
            ].map((stat, index) => (
              <div key={stat.label} className={`px-3 py-5 text-center sm:px-5 lg:py-6 ${index % 2 !== 0 ? 'border-s border-white/10' : ''} ${index >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''} ${index > 0 ? 'lg:border-s lg:border-white/10' : ''}`}>
                <dd dir="ltr" className="text-xl font-extrabold text-[#AEBBA3] sm:text-2xl">
                  <AnimatedCounter value={stat.value} duration={2000} />
                </dd>
                <dt className="mt-1 text-[11px] font-bold text-[#F2F0E8]/55 sm:text-xs">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              {lang === 'ar' ? 'قصتنا' : 'Our Story'}
            </p>
            <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl">
              {lang === 'ar' ? 'رعاية تبدأ بالاهتمام.' : 'Care that begins with listening.'}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-[1.9] text-ink-secondary sm:text-xl">
              {CLINIC_INFO.clinicPhilosophy[lang]}
            </p>
            <p className="mt-5 text-sm leading-[1.9] text-ink-muted sm:text-base">
              {lang === 'ar'
                ? 'نشرح التشخيص وخطوات العلاج بصورة واضحة، ونوازن بين الدقة الطبية والراحة الإنسانية كي يشعر كل مريض بالاطمئنان طوال رحلته.'
                : 'We explain diagnosis and treatment clearly, balancing clinical precision with a human experience that keeps every patient reassured.'}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                {lang === 'ar' ? 'تعرف على الطبيب' : 'Meet the Doctor'}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-[1.9] text-ink-secondary">
                {CLINIC_INFO.doctorBio[lang]}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface-subtle">
                <img
                  src={CLINIC_IMAGES.doctorPortrait}
                  alt={CLINIC_INFO.doctorTitle[lang]}
                  className="h-full w-full object-cover object-[50%_22%]"
                />
                <span className="absolute bottom-5 start-5 flex items-center gap-2 border-s-2 border-accent bg-surface-elevated/90 px-4 py-3 text-ink backdrop-blur-sm">
                  <AnimatedCounter value="7" duration={1800} className="text-2xl font-extrabold leading-none text-accent" />
                  <span className="text-xs font-extrabold">
                    {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div>
                <p className="mb-2 text-sm font-extrabold text-brand">
                  {lang === 'ar' ? 'دكتور' : 'Dr.'}
                </p>
                <img
                  src={CLINIC_IMAGES.doctorWordmark}
                  alt={CLINIC_INFO.doctorTitle[lang]}
                  className="h-32 w-auto max-w-[520px] object-contain object-start mix-blend-screen sm:h-36"
                />
                <p className="mt-3 text-base font-semibold text-brand sm:text-lg">
                  {CLINIC_INFO.specialty[lang]}
                </p>
                <div className="mt-5 inline-flex items-center gap-3 border-s-2 border-accent ps-4">
                  <AnimatedCounter value="7" duration={1800} className="text-4xl font-extrabold leading-none text-accent" />
                  <span className="text-sm font-extrabold text-ink">
                    {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                  </span>
                </div>
              </div>

              <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {DOCTOR_CREDENTIALS.map((credential) => (
                  <div key={credential.id} className="border-t border-line pt-5">
                    <Stethoscope className="h-5 w-5 text-brand" aria-hidden="true" />
                    <h3 className="mt-4 text-sm font-extrabold text-ink sm:text-base">
                      {credential.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {credential.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'فلسفتنا' : 'Our Philosophy'}
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
              {lang === 'ar' ? 'رعاية تتمحور حولك.' : 'Care designed around you.'}
            </h2>
          </div>

          <ol className="relative mt-12 grid gap-0 before:absolute before:start-8 before:top-8 before:bottom-8 before:w-px before:bg-line lg:grid-cols-4 lg:before:start-[12.5%] lg:before:end-[12.5%] lg:before:top-8 lg:before:bottom-auto lg:before:h-px lg:before:w-auto">
            {philosophy.map((value, index) => {
              const Icon = value.icon;
              return (
                <li
                  key={value.title}
                  className="relative flex gap-5 border-b border-line py-7 first:border-t lg:min-h-[250px] lg:flex-col lg:items-center lg:border-b-0 lg:py-0 lg:text-center"
                >
                  <span dir="ltr" className="relative z-10 inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brand/45 bg-surface text-2xl font-extrabold tabular-nums text-brand shadow-[0_0_0_6px_var(--color-surface)] lg:shadow-[0_0_0_8px_var(--color-surface)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 pt-1 lg:pt-0">
                    <div className="flex items-center gap-3 lg:flex-col lg:gap-4">
                      <Icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.7} aria-hidden="true" />
                      <h3 className="text-lg font-extrabold text-ink sm:text-xl">{value.title}</h3>
                    </div>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted sm:text-base lg:mx-auto lg:mt-3">{value.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
                {lang === 'ar' ? 'رعاية متكاملة لابتسامتك.' : 'Complete care for your smile.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('services')}
              className="inline-flex min-h-12 items-center gap-2 self-start text-sm font-extrabold text-ink transition-colors hover:text-brand sm:self-auto"
            >
              <span>{lang === 'ar' ? 'استكشف جميع الخدمات' : 'Explore All Services'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8 xl:gap-8">
            {selectedServices.map((service) => (
              <article
                key={service.id}
                onClick={() => navigateTo('services')}
                role="link"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    navigateTo('services');
                  }
                }}
                className="group relative flex aspect-[4/5] min-h-[430px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#303936] bg-[#171B19] p-7 text-center shadow-[0_14px_28px_-22px_rgba(0,0,0,0.95)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#AEBBA3]/70 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AEBBA3] sm:p-8"
              >
                <img
                  src={getServiceImage(service.imageKey)}
                  alt={service.title[lang]}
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

                <div className="relative z-10">
                  <h3 className="text-xl font-extrabold leading-tight text-[#F2F0E8] transition-colors duration-200 group-hover:text-[#AEBBA3] sm:text-2xl">
                    {service.title[lang]}
                  </h3>
                </div>

                <div className="relative z-10 mt-auto pt-8">
                  <p className="mx-auto max-w-[19rem] text-sm font-medium leading-[1.75] text-[#F2F0E8]/90">
                    {service.shortDesc[lang]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#AEBBA3] opacity-85 transition-opacity duration-200 group-hover:opacity-100">
                    <span>{lang === 'ar' ? 'احجز هذه الخدمة' : 'Book This Service'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'رعاية الأطفال' : 'Pediatric Dentistry'}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {lang === 'ar' ? 'ابتسامة صغيرة تستحق اهتمامًا كبيرًا.' : 'A small smile deserves exceptional care.'}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.9] text-ink-secondary">
              {lang === 'ar'
                ? 'نهتم بتقديم تجربة لطيفة ومريحة للأطفال، تساعدهم على الشعور بالأمان والثقة خلال زيارة طبيب الأسنان.'
                : 'We create a gentle and comfortable experience that helps children feel safe and confident during their dental visits.'}
            </p>
            <button
              type="button"
              onClick={() => navigateTo('children')}
              className="mt-7 inline-flex min-h-12 items-center gap-2 border-b border-brand pb-1 text-sm font-extrabold text-ink"
            >
              <span>{lang === 'ar' ? 'شاهد معرض الأطفال' : 'View Children Gallery'}</span>
              <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {[0, 1, 2].map((index) => (
              <img
                key={index}
                src={`/kids/${index + 1}.webp`}
                alt={lang === 'ar' ? 'صورة لطفل في العيادة' : 'Child dental care moment'}
                loading="lazy"
                className={`${index === 0 ? 'row-span-2 h-[420px]' : 'h-[203px]'} w-full rounded-[1.25rem] object-cover`}
              />
            ))}
          </div>
        </div>
      </section>

      <section ref={ctaRef} className="about-cta-section px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="about-cta-card relative mx-auto min-h-[390px] max-w-7xl overflow-hidden rounded-[1.5rem] border border-white/10 text-center shadow-[var(--shadow-card)] sm:min-h-[430px]">
          <img
            src={CLINIC_IMAGES.banners[0]}
            alt={lang === 'ar' ? 'خدمات عيادة د. محمد ثروت عمارة' : 'Dr. Mohamed Tharwat dental clinic'}
            loading="lazy"
            className="about-cta-image absolute inset-0 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#111313]/72" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111313]/58 via-transparent to-[#111313]/15" />

          <div className="about-cta-content relative z-10 flex min-h-[390px] flex-col items-center justify-center px-6 py-12 sm:min-h-[430px] sm:px-10 sm:py-16">
            <Users className="h-7 w-7 text-brand" aria-hidden="true" />
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {lang === 'ar' ? 'خطوتك الأولى نحو ابتسامة أكثر ثقة.' : 'Take the first step toward a more confident smile.'}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/82 sm:text-base">
              {lang === 'ar'
                ? 'نحن هنا لمساعدتك في الاهتمام بصحة أسنانك، بداية من الاستشارة وحتى اختيار الرعاية المناسبة.'
                : 'We are here to help you care for your dental health, from the first consultation to your personalized treatment plan.'}
            </p>
            <button
              type="button"
              onClick={() => navigateTo('home', '#booking')}
              className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-lg bg-brand px-6 text-sm font-extrabold text-[#111313] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-mint"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}