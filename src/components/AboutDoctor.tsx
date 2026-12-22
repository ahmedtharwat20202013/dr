import { Award, CheckCircle2, Quote } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CLINIC_INFO,
  CLINIC_STATS,
  DOCTOR_CREDENTIALS,
} from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { AnimatedCounter } from './AnimatedCounter';

export function AboutDoctor() {
  const { lang } = useApp();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line bg-surface-subtle/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Doctor Portrait Column */}
          <div className="lg:col-span-5 lg:order-1">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <figure className="group relative overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-surface-subtle shadow-[0_18px_45px_-20px_rgba(0,0,0,0.72)]">
                  <img
                    src={CLINIC_IMAGES.doctorPortrait}
                    alt={
                      lang === 'ar'
                        ? 'د. محمد ثروت عمارة - أخصائي زراعة وتجميل وجراحة الفم والأسنان'
                        : 'Dr. Mohamed Tharwat Emara — Dental Implantology, Cosmetic and Oral Surgery Specialist'
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* Bio & Credentials Column */}
          <div className="text-start lg:col-span-7 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1 text-xs font-bold text-brand">
              <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{lang === 'ar' ? 'عن الطبيب والعيادة' : 'Meet Your Dentist'}</span>
            </div>

            <p className="mt-5 text-sm font-extrabold text-brand">
              {lang === 'ar' ? 'دكتور' : 'Dr.'}
            </p>
            <img
              src={CLINIC_IMAGES.doctorWordmark}
              alt={CLINIC_INFO.doctorTitle[lang]}
              className="mt-2 h-24 w-auto max-w-[470px] object-contain object-start mix-blend-screen sm:h-28"
            />

            <p className="mt-2 text-sm font-semibold text-brand sm:text-base">
              {CLINIC_INFO.specialty[lang]}
            </p>

            <div className="mt-5 inline-flex items-center gap-3 border-s-2 border-accent ps-4 py-1">
              <AnimatedCounter value="7" duration={1800} className="text-4xl font-extrabold leading-none text-accent" />
              <span className="text-xs font-extrabold leading-tight text-ink">
                {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {CLINIC_INFO.doctorBio[lang]}
            </p>

            {/* Credentials List */}
            <ul className="mt-7 grid gap-x-8 gap-y-5 border-y border-line py-6 text-start sm:grid-cols-2">
              {DOCTOR_CREDENTIALS.map((credential) => (
                <li
                  key={credential.id}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      {credential.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {credential.detail[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Clinic Philosophy */}
            <blockquote className="mt-7 flex items-start gap-3.5 rounded-2xl border border-line border-s-4 border-s-accent bg-surface-elevated p-5 shadow-xs">
              <Quote
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed font-medium text-ink-secondary sm:text-base">
                {CLINIC_INFO.clinicPhilosophy[lang]}
              </p>
            </blockquote>
          </div>
        </div>

        {/* Trust Counters */}
        <dl className="mt-12 grid grid-cols-2 divide-x divide-line border-y border-line lg:mt-16 lg:grid-cols-4 rtl:divide-x-reverse">
          {CLINIC_STATS.map((stat, index) => (
            <div
              key={stat.id}
              className="px-3 py-7 text-center sm:px-5"
            >
              <dd
                dir="ltr"
                className="tabular-nums-data text-2xl font-extrabold text-brand sm:text-3xl"
              >
                <AnimatedCounter value={stat.value[lang]} duration={2000 + index * 200} />
              </dd>
              <dt className="mt-1.5 text-xs font-semibold text-ink-muted sm:text-sm">
                {stat.label[lang]}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default AboutDoctor;
