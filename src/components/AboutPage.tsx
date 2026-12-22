import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CalendarCheck,
  Camera,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CLINIC_INFO,
  DOCTOR_CREDENTIALS,
  REVIEWS,
} from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { AnimatedCounter } from './AnimatedCounter';

interface TrustBadge {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  description: string;
}

interface PhilosophyItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  placeholder?: boolean;
}

export function AboutPage() {
  const { lang, navigateTo } = useApp();
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Prepare trust badges using verified data only
  const trustBadges: TrustBadge[] = [
    {
      icon: Award,
      title: lang === 'ar' ? 'سنوات الخبرة' : 'Years Experience',
      value: '7+',
      description: lang === 'ar' ? 'في زراعة وتجميل الأسنان' : 'In Implant & Cosmetic Dentistry',
    },
    {
      icon: Star,
      title: lang === 'ar' ? 'تقييم المرضى' : 'Patient Rating',
      value: '5.0',
      description: lang === 'ar' ? 'على جوجل (تقييمات موثقة)' : 'On Google (Verified Reviews)',
    },
    {
      icon: ShieldCheck,
      title: lang === 'ar' ? 'التعقيم' : 'Sterilization',
      value: '100%',
      description: lang === 'ar' ? 'معايير مشفى درجة B' : 'Hospital-Grade Class B',
    },
    {
      icon: Users,
      title: lang === 'ar' ? 'مرضى سعداء' : 'Happy Patients',
      value: '3,500+',
      description: lang === 'ar' ? 'حالات موثقة' : 'Documented Cases',
    },
    {
      icon: Award,
      title: lang === 'ar' ? 'شهادات معتمدة' : 'Certified Certificates',
      value: '7',
      description: lang === 'ar' ? 'شهادات تخصصية معتمدة' : 'Accredited Specialty Certificates',
    },
  ];

  // Philosophy cards
  const philosophyItems: PhilosophyItem[] = [
    {
      icon: HeartHandshake,
      title: lang === 'ar' ? 'الاهتمام بالمريض أولاً' : 'Patient-First Care',
      description: lang === 'ar'
        ? 'نستمع لفهم احتياجاتك، ثم نبني خطة العلاج حولك.'
        : 'We listen to understand your needs, then build the plan around you.',
    },
    {
      icon: ShieldCheck,
      title: lang === 'ar' ? 'الأمان والتعقيم المطلق' : 'Safety & Sterilization',
      description: lang === 'ar'
        ? 'أجهزة أوتوكلاف درجة B، أدوات مغلفة لكل مريض، وبروتوكولات مشفى.'
        : 'Class-B autoclave, individually sealed instruments, hospital-grade protocols.',
    },
    {
      icon: Sparkles,
      title: lang === 'ar' ? 'الدقة الرقمية' : 'Digital Precision',
      description: lang === 'ar'
        ? 'التشخيص بالأشعة ثلاثية الأبعاد والتخطيط الرقمي للزراعة والتجميل.'
        : '3D CBCT diagnostics and digital planning for implants and aesthetics.',
    },
    {
      icon: Stethoscope,
      title: lang === 'ar' ? 'الراحة والتجربة الهادئة' : 'Comfort & Calm Experience',
      description: lang === 'ar'
        ? 'تخدير مريح، علاج جذور بأجهزة الروتاري، ومتابعة واتساب بعد كل زيارة.'
        : 'Comfortable anesthesia, rotary endodontics, and WhatsApp follow-up after every visit.',
    },
  ];

  // Gallery images - using existing images with clear placeholders
  const galleryImages: GalleryImage[] = [
    {
      src: CLINIC_IMAGES.hero,
      alt: lang === 'ar' ? 'استقبال العيادة ومنطقة الانتظار' : 'Clinic reception and waiting area',
      caption: lang === 'ar' ? 'منطقة الاستقبال والانتظار' : 'Reception & Waiting Area',
    },
    {
      src: CLINIC_IMAGES.doctorPortrait,
      alt: lang === 'ar' ? 'د. محمد ثروت في غرفة العلاج' : 'Dr. Mohamed in treatment room',
      caption: lang === 'ar' ? 'غرفة العلاج الرئيسية' : 'Main Treatment Room',
    },
    {
      src: CLINIC_IMAGES.cases.implantAfter,
      alt: lang === 'ar' ? 'وحدة التعقيم وأجهزة الأوتوكلاف' : 'Sterilization unit and autoclaves',
      caption: lang === 'ar' ? 'وحدة التعقيم المركزية' : 'Central Sterilization Unit',
      placeholder: true,
    },
    {
      src: CLINIC_IMAGES.banners[0],
      alt: lang === 'ar' ? 'منطقة أشعة CBCT ثلاثية الأبعاد' : '3D CBCT imaging area',
      caption: lang === 'ar' ? 'غرفة الأشعة ثلاثية الأبعاد' : '3D CBCT Imaging Suite',
      placeholder: true,
    },
    {
      src: CLINIC_IMAGES.cases.cosmeticAfter,
      alt: lang === 'ar' ? 'مختبر الأسنان الرقمي' : 'Digital dental lab',
      caption: lang === 'ar' ? 'مختبر التصميم الرقمي للابتسامة' : 'Digital Smile Design Lab',
      placeholder: true,
    },
    {
      src: CLINIC_IMAGES.cases.orthoAfter,
      alt: lang === 'ar' ? 'غرفة استشارات الأطفال' : 'Pediatric consultation room',
      caption: lang === 'ar' ? 'غرفة رعاية الأطفال' : 'Pediatric Care Room',
      placeholder: true,
    },
  ];

  // Filter verified reviews only
  const verifiedReviews = REVIEWS.filter((r) => r.verified).slice(0, 6);

  const isVisible = (id: string) => visibleSections.has(id);

  const scrollToBooking = () => {
    navigateTo('home', '#booking');
  };

  return (
    <div className="min-h-screen bg-surface text-ink">
      {/* ============ HERO / SUMMARY ============ */}
      <section
        id="about-hero"
        ref={(el) => { sectionRefs.current['about-hero'] = el; }}
        className="relative overflow-hidden border-b border-line bg-surface-subtle/60 py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Content */}
            <div
              className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible('about-hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-4 py-1.5 text-xs font-bold text-brand">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inset-0 h-2 w-2 rounded-full bg-brand animate-pulse" />
                </span>
                {lang === 'ar' ? 'عيادة د. محمد ثروت عمارة' : 'Dr. Mohamed Tharwat Dental Care'}
              </p>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
                {lang === 'ar'
                  ? 'رعاية أسنان متمحورة حولك: دقيقة، آمنة، وهادئة.'
                  : 'Dental care centered on you: precise, safe, and calm.'}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-[1.8] text-ink-secondary">
                {lang === 'ar'
                  ? 'د. محمد ثروت عمارة — أخصائي زراعة وتجميل وجراحة الفم والأسنان في بهبيت الحجارة، الغربية. نجمع بين الخبرة الإكلينيكية (٧+ سنوات) وأحدث التقنيات الرقمية في بيئة طبية معقمة بالكامل بمعايير المشفى.'
                  : 'Dr. Mohamed Tharwat Emara — Specialist in Dental Implantology, Cosmetic & Oral Surgery in Behbeit El-Hegara, Gharbia. Combining 7+ years of clinical expertise with cutting-edge digital technology in a fully hospital-grade sterilized environment.'}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-brand px-8 text-base font-extrabold text-surface transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}</span>
                </button>

                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-line bg-surface-elevated px-8 text-base font-semibold text-ink transition-[background-color,border-color] duration-200 hover:bg-surface-subtle hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <MessageSquare className="h-5 w-5 text-green-500" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تواصل واتساب' : 'WhatsApp Us'}</span>
                </a>

                <a
                  href={CLINIC_INFO.mobileHref}
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-line bg-surface-elevated px-8 text-base font-semibold text-ink transition-[background-color,border-color] duration-200 hover:bg-surface-subtle hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums-data">{CLINIC_INFO.mobileDisplay}</span>
                </a>
              </div>
            </div>

            {/* Visual: Doctor Portrait */}
            <div
              className="relative lg:col-span-5 lg:col-start-8"
              aria-hidden="true"
            >
              <div
                className={`relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-2xl bg-surface-subtle shadow-[0_20px_50px_-24px_rgba(0,0,0,0.5)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible('about-hero') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <img
                  src={CLINIC_IMAGES.doctorPortrait}
                  alt=""
                  className="h-full w-full object-cover object-[50%_25%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <div
                className={`absolute -bottom-6 -start-6 max-w-xs rounded-2xl border border-line bg-surface-elevated/95 px-5 py-4 shadow-xl backdrop-blur-md transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible('about-hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-ink">
                      <AnimatedCounter value="7+" duration={1800} className="tabular-nums" />
                    </p>
                    <p className="text-xs font-semibold text-ink-muted">
                      {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location badge */}
              <div
                className={`absolute bottom-6 end-6 max-w-xs rounded-2xl border border-line bg-surface-elevated/95 px-5 py-4 shadow-xl backdrop-blur-md transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible('about-hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '500ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-gold/10 text-accent-gold">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="text-sm leading-snug text-ink-secondary">
                    <p className="font-semibold text-ink">{lang === 'ar' ? 'بهبيت الحجارة، الغربية' : 'Behbeit El-Hegara, Gharbia'}</p>
                    <p className="text-xs text-ink-muted">{lang === 'ar' ? 'أمام مسجد عبدالمنعم رياض' : 'In front of Abdel Moneim Riad Mosque'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST BADGES ============ */}
      <section
        id="trust-badges"
        ref={(el) => { sectionRefs.current['trust-badges'] = el; }}
        className="border-b border-line py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-2 gap-4 sm:grid-cols-5 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('trust-badges') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {trustBadges.map((badge, index) => (
              <article
                key={badge.title}
                className={`relative rounded-2xl border border-line bg-surface-elevated/50 p-6 text-center transition-all duration-300 hover:border-brand/30 hover:bg-surface-elevated hover:shadow-lg ${
                  isVisible('trust-badges') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <badge.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-3xl font-extrabold text-ink tabular-nums sm:text-4xl">
                  <AnimatedCounter value={badge.value} duration={1800} className="tabular-nums" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-ink">{badge.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{badge.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DOCTOR STORY ============ */}
      <section
        id="doctor-story"
        ref={(el) => { sectionRefs.current['doctor-story'] = el; }}
        className="border-b border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Photo */}
            <div className="lg:col-span-5">
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-subtle shadow-[0_20px_50px_-24px_rgba(0,0,0,0.4)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible('doctor-story') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                <img
                  src={CLINIC_IMAGES.doctorPortrait}
                  alt={lang === 'ar' ? 'د. محمد ثروت عمارة - أخصائي زراعة وتجميل وجراحة الفم والأسنان' : 'Dr. Mohamed Tharwat Emara - Dental Implantology, Cosmetic & Oral Surgery Specialist'}
                  className="h-full w-full object-cover object-[50%_22%]"
                />
              </div>

              {/* Credentials badges */}
              <div
                className={`mt-6 grid gap-4 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible('doctor-story') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {DOCTOR_CREDENTIALS.slice(0, 2).map((cred, index) => (
                  <div
                    key={cred.id}
                    className="rounded-xl border border-line bg-surface-elevated p-5 transition-all hover:border-brand/30"
                    style={{ transitionDelay: `${300 + index * 80}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-ink">{cred.title[lang]}</h4>
                        <p className="mt-1 text-sm text-ink-muted">{cred.detail[lang]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Story Content */}
            <div
              className={`lg:col-span-7 lg:ps-8 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible('doctor-story') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                {lang === 'ar' ? 'تعرف على الطبيب' : 'Meet the Doctor'}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl lg:text-5xl">
                {lang === 'ar' ? 'رعاية تبدأ بالاهتمام، وتستمر بالتميز.' : 'Care that begins with listening, continues with excellence.'}
              </h2>

              <div className="mt-6 prose prose-invert max-w-none text-ink-secondary">
                <p className="text-lg leading-[1.85]">{CLINIC_INFO.doctorBio[lang]}</p>
              </div>

              {/* Signature */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={CLINIC_IMAGES.doctorWordmark}
                  alt={CLINIC_INFO.doctorTitle[lang]}
                  className="h-24 w-auto max-w-[400px] object-contain mix-blend-screen"
                />
                <div className="border-s-2 border-brand ps-4">
                  <p className="text-sm font-semibold text-brand">{lang === 'ar' ? 'دكتور' : 'Dr.'}</p>
                  <p className="text-lg font-extrabold text-ink">{CLINIC_INFO.doctorTitle[lang]}</p>
                  <p className="text-sm text-ink-muted">{CLINIC_INFO.specialty[lang]}</p>
                </div>
              </div>

              {/* Remaining credentials */}
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {DOCTOR_CREDENTIALS.slice(2).map((cred, index) => (
                  <div
                    key={cred.id}
                    className="rounded-xl border border-line bg-surface-elevated p-5 transition-all hover:border-brand/30"
                    style={{ transitionDelay: `${400 + index * 80}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-ink">{cred.title[lang]}</h4>
                        <p className="mt-1 text-sm text-ink-muted">{cred.detail[lang]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PHILOSOPHY ============ */}
      <section
        id="philosophy"
        ref={(el) => { sectionRefs.current['philosophy'] = el; }}
        className="border-b border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-2xl transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('philosophy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'فلسفتنا' : 'Our Philosophy'}
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl">
              {lang === 'ar' ? 'أربعة مبادئ توجه كل قرار نتخذه.' : 'Four principles that guide every decision we make.'}
            </h2>
          </div>

          <div
            className={`mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('philosophy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {philosophyItems.map((item, index) => (
              <article
                key={item.title}
                className="relative rounded-2xl border border-line bg-surface-elevated/50 p-6 transition-all duration-300 hover:border-brand/30 hover:bg-surface-elevated hover:shadow-lg"
                style={{ transitionDelay: `${100 + index * 100}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLINIC GALLERY ============ */}
      <section
        id="clinic-gallery"
        ref={(el) => { sectionRefs.current['clinic-gallery'] = el; }}
        className="border-b border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('clinic-gallery') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                {lang === 'ar' ? 'جولة في العيادة' : 'Clinic Tour'}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl">
                {lang === 'ar' ? 'بيئة طبية مصممة لراحتك وسلامتك.' : 'A medical environment designed for your comfort and safety.'}
              </h2>
            </div>
            <p className="text-sm text-ink-muted">
              {lang === 'ar'
                ? 'الصور أدناه تمثل مرافق العيادة. استبدل بالصور الحقيقية عند توفرها.'
                : 'Images below represent clinic facilities. Replace with real photos when available.'}
            </p>
          </div>

          <div
            className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('clinic-gallery') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {galleryImages.map((image, index) => (
              <article
                key={image.caption}
                className="relative group overflow-hidden rounded-2xl bg-surface-subtle transition-all duration-300 hover:shadow-xl"
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
                {image.placeholder && (
                  <div className="absolute inset-0 flex items-center justify-center bg-surface/60 backdrop-blur-sm text-center px-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated/90 px-3 py-1.5 text-xs font-medium text-ink-muted backdrop-blur">
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                      {lang === 'ar' ? 'صورة placeholder — استبدل بصورة حقيقية' : 'Placeholder — replace with real photo'}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-semibold text-white drop-shadow-lg">{image.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div
            className={`mt-8 text-center transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('clinic-gallery') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <p className="text-sm text-ink-muted">
              {lang === 'ar'
                ? '📷 ملاحظة: الصور أعلاه placeholder. يرجى استبدالها بصور حقيقية للعيادة (الاستقبال، غرفة العلاج، التعقيم، الأشعة، المختبر، غرفة الأطفال).'
                : '📷 Note: Images above are placeholders. Please replace with real clinic photos (reception, treatment room, sterilization, imaging, lab, pediatric room).'}
            </p>
          </div>
        </div>
      </section>

      {/* ============ SOCIAL PROOF ============ */}
      <section
        id="social-proof"
        ref={(el) => { sectionRefs.current['social-proof'] = el; }}
        className="border-b border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-2xl transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('social-proof') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              {lang === 'ar' ? 'آراء المرضى' : 'Patient Reviews'}
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl">
              {lang === 'ar' ? 'ثقة بناها مرضانا بتجاربهم الحقيقية.' : 'Trust built through real patient experiences.'}
            </h2>
          </div>

          {verifiedReviews.length > 0 ? (
            <div
              className={`mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible('social-proof') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {verifiedReviews.map((review, index) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-line bg-surface-elevated/50 p-6 transition-all duration-300 hover:border-brand/30 hover:bg-surface-elevated hover:shadow-lg"
                  style={{ transitionDelay: `${100 + index * 80}ms` }}
                >
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-ink-muted'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-base leading-relaxed text-ink-secondary">
                    &ldquo;{review.text[lang]}&rdquo;
                  </blockquote>

                  <footer className="mt-5 flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-ink">{review.author[lang]}</p>
                      <p className="text-xs text-ink-muted">
                        {review.treatment[lang]} &bull; {review.date[lang]}
                      </p>
                    </div>
                    {review.verified && (
                      <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {lang === 'ar' ? 'موثق' : 'Verified'}
                      </span>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div
              className={`mt-12 rounded-2xl border-2 border-dashed border-line bg-surface-subtle/50 p-12 text-center transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible('social-proof') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-line text-ink-muted">
                <Star className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-ink">
                {lang === 'ar' ? 'أضف آراء مرضى حقيقية هنا' : 'Add Real Patient Reviews Here'}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                {lang === 'ar'
                  ? 'هذا القسم مخصص لعرض تقييمات مرضى حقيقية وموثقة. عند توفر التقييمات، ستظهر تلقائياً هنا.'
                  : 'This section is for displaying real, verified patient reviews. When reviews are available, they will appear here automatically.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section
        id="final-cta"
        ref={(el) => { sectionRefs.current['final-cta'] = el; }}
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`relative overflow-hidden rounded-3xl bg-surface-subtle p-8 sm:p-12 lg:p-16 text-center shadow-[0_20px_50px_-24px_rgba(0,0,0,0.4)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible('final-cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--brand-primary)_0%,_transparent_70%)] opacity-5" aria-hidden="true" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Users className="h-8 w-8" aria-hidden="true" />
                </div>
              </div>

              <h2 className="text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl lg:text-5xl">
                {lang === 'ar' ? 'جاهز لابتسامة جديدة؟' : 'Ready for a New Smile?'}
              </h2>

              <p className="mt-5 text-lg leading-[1.8] text-ink-secondary max-w-xl mx-auto">
                {lang === 'ar'
                  ? 'نحن هنا لمساعدتك في كل خطوة — من الاستشارة الأولى وحتى المتابعة بعد العلاج. احجز موعدك اليوم وابدأ رحلة ابتسامتك بثقة.'
                  : "We're here to help at every step — from the first consultation to post-treatment follow-up. Book your appointment today and start your smile journey with confidence."}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-brand px-8 text-base font-extrabold text-surface transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}</span>
                </button>

                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-line bg-surface-elevated px-8 text-base font-semibold text-ink transition-[background-color,border-color] duration-200 hover:bg-surface-subtle hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <MessageSquare className="h-5 w-5 text-green-500" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تواصل واتساب' : 'WhatsApp Us'}</span>
                </a>

                <a
                  href={CLINIC_INFO.mobileHref}
                  className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-line bg-surface-elevated px-8 text-base font-semibold text-ink transition-[background-color,border-color] duration-200 hover:bg-surface-subtle hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums-data">{CLINIC_INFO.mobileDisplay}</span>
                </a>
              </div>

              <p className="mt-8 text-sm text-ink-muted">
                {lang === 'ar'
                  ? 'ساعات العمل: السبت – الخميس | 4:00 م – 11:00 م • الجمعة إجازة'
                  : 'Hours: Sat – Thu | 4:00 PM – 11:00 PM • Friday Closed'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;