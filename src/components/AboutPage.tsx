
import { useApp } from '../context/AppContext';
import { CLINIC_IMAGES } from '../data/imageManifest';

export function AboutPage() {
  const { lang } = useApp();

  const doctorBio = {
    ar: {
      name: 'دكتور محمد ثروت عمارة',
      title: 'طبيب أسنان – خبرة واهتمام بابتسامتك',
      paragraphs: [
        'يؤمن د. محمد ثروت عمارة بأن العناية بالأسنان لا تقتصر على العلاج فقط، بل تبدأ بالاهتمام براحة المريض وفهم احتياجاته وتقديم الرعاية المناسبة له.',
        'يحرص على توفير تجربة علاجية تجمع بين الدقة الطبية والاهتمام بأدق التفاصيل، مع التركيز على راحة المريض ومساعدته في الوصول إلى ابتسامة صحية وجميلة، في بيئة طبية مريحة واحترافية.',
        'ابتسامتك تستحق عناية خاصة.',
      ],
    },
    en: {
      name: 'Dr. Mohamed Tharwat Emara',
      title: 'Dentist – Dedicated to Your Smile',
      paragraphs: [
        'Dr. Mohamed Tharwat Emara believes that dental care goes beyond treatment. It begins with understanding each patient\'s needs, ensuring their comfort, and providing personalized care.',
        'He is committed to delivering a professional dental experience built on clinical precision, attention to detail, and a patient-centered approach, helping every patient achieve a healthier and more confident smile in a welcoming and comfortable environment.',
        'Your smile deserves exceptional care.',
      ],
    },
  };

  const missionVision = {
    ar: {
      vision: {
        heading: 'رؤيتنا',
        text: 'نحو ابتسامة صحية تدوم بثقة. نسعى إلى أن نكون وجهة موثوقة في طب الأسنان، من خلال تقديم رعاية طبية تهتم بصحة الفم والأسنان، وتضع راحة المريض واحتياجاته في مقدمة أولوياتها.',
      },
      mission: {
        heading: 'رسالتنا',
        text: 'رعاية متكاملة تبدأ بالاهتمام بك. نلتزم بتقديم تجربة علاجية قائمة على الدقة والاهتمام بالتفاصيل، وفهم احتياجات كل مريض، مع الحرص على توفير بيئة مريحة ورعاية طبية تليق بثقته.',
      },
    },
    en: {
      vision: {
        heading: 'Our Vision',
        text: 'Creating healthier smiles that last. Our vision is to become a trusted destination for dental care by providing quality treatment that prioritizes oral health, patient comfort, and individual needs.',
      },
      mission: {
        heading: 'Our Mission',
        text: 'Comprehensive care that begins with you. We are committed to delivering a thoughtful dental experience built on clinical precision, attention to detail, and an understanding of every patient\'s needs, while maintaining a welcoming and comfortable environment.',
      },
    },
  };

  const bio = doctorBio[lang];
  const mv = missionVision[lang];

  return (
    <div className="bg-[#111313] text-[#F2F0E8]">

      {/* Hero Section */}
     <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
  <div className="relative w-full min-h-[85svh] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:rounded-[2rem]">
    <img
      src={CLINIC_IMAGES.banners[0]}
      alt={lang === 'ar' ? 'عيادة د. محمد ثروت عمارة' : 'Dr. Mohamed Tharwat Dental Clinic'}
      className="absolute inset-0 h-full w-full object-cover brightness-[0.82] contrast-[1.06] saturate-[0.78]"
      style={{ objectPosition: 'center 60%' }}
    />

          {/* Subtle Dark Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111313]/55 via-transparent to-[#111313]/25"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#111313]/20"
          />

          {/* Bottom Cutout Notch - RTL / LTR */}
          <div
            className={`absolute bottom-0 ${
              lang === 'ar'
                ? 'right-0 rounded-tl-[1.5rem] sm:rounded-tl-[2rem]'
                : 'left-0 rounded-tr-[1.5rem] sm:rounded-tr-[2rem]'
            } bg-[#111313] pb-3 px-5 pt-4 sm:pb-4 sm:px-6 sm:pt-5 lg:pb-5 lg:px-8 lg:pt-6`}
          >

            {/* Top Concave Corner */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute -top-5 ${
                lang === 'ar' ? 'right-0' : 'left-0'
              } h-5 w-5 fill-[#111313] ${lang === 'ar' ? '' : '-rotate-90'}`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>

            {/* Side Concave Corner */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute bottom-0 ${
                lang === 'ar' ? '-left-5 rotate-90' : '-right-5'
              } h-5 w-5 fill-[#111313]`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>

            <h1
              className={`text-3xl font-extrabold leading-none text-[#AEBBA3] sm:text-4xl lg:text-[2.85rem] ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}
            >
              {lang === 'ar' ? 'من نحن' : 'About Us'}
            </h1>
          </div>
        </div>
      </section>

      {/* Doctor Bio Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid gap-8 sm:grid-cols-2">

          {/* Doctor Image */}
          <div className="relative h-[400px] w-full overflow-hidden rounded-[1.5rem] bg-[#171B19] lg:h-[520px] order-2">
            <img
              src="/images/about-doctor-placeholder.webp"
              alt={lang === 'ar' ? 'د. محمد ثروت عمارة' : 'Dr. Mohamed Tharwat Emara'}
              className="h-full w-full object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111313]/60 via-transparent to-transparent"
            />
          </div>

          {/* Doctor Information */}
          <div
            className={`flex flex-col justify-center gap-6 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            } order-1`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#AEBBA3]">
              {lang === 'ar' ? 'تعرف على الطبيب' : 'Meet the Doctor'}
            </p>

            <h2
              className={`font-semibold leading-[1.15] tracking-tight text-[#F2F0E8] ${
                lang === 'ar' ? 'w-full' : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {lang === 'ar' ? (
                <>
                  <span className="sr-only">دكتور محمد ثروت عمارة</span>

                  <span className="mx-auto inline-flex w-fit max-w-full flex-col items-center lg:mx-0">
                    <span className="relative z-10 text-[2.15rem] font-bold leading-none tracking-wide text-[#AEBBA3] sm:text-[2.75rem] lg:text-[3.15rem] xl:text-[3.45rem]">
                      دكتور
                    </span>

                    <img
                      src={CLINIC_IMAGES.doctorWordmark}
                      alt="محمد ثروت عمارة"
                      className="mt-2 h-auto w-[320px] max-w-full object-contain sm:mt-2.5 sm:w-[420px] lg:w-[500px] xl:w-[560px]"
                    />
                  </span>
                </>
              ) : (
                <span className="block whitespace-nowrap text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
                  Dr. Mohamed Tharwat
                </span>
              )}
            </h2>

            <p className="text-base font-medium text-[#F2F0E8]/80 sm:text-lg">
              {bio.title}
            </p>

            <div className="space-y-5 text-[#F2F0E8]/70 leading-[1.85] sm:text-lg">
              {bio.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 border-t border-white/10">
        <div className="grid gap-8 sm:grid-cols-2 items-center">

          {/* Mission & Vision Image */}
          <div className="relative h-[520px] w-full overflow-hidden rounded-[1.5rem] bg-[#171B19] lg:h-[640px] order-1">
            <img
              src="/images/mission-vision-placeholder.webp"
              alt={`${mv.vision.heading} & ${mv.mission.heading}`}
              className="h-full w-full object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111313]/60 via-transparent to-transparent"
            />
          </div>

          {/* Mission & Vision Content */}
          <div
            className={`flex flex-col justify-center gap-8 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            } order-2`}
          >

            {/* Vision */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#AEBBA3]">
                {lang === 'ar' ? 'رؤية' : 'Vision'}
              </p>

              <h3 className="text-2xl font-extrabold leading-[1.2] text-[#F2F0E8] sm:text-3xl">
                {mv.vision.heading}
              </h3>

              <p className="text-[#F2F0E8]/70 leading-[1.85] sm:text-lg">
                {mv.vision.text}
              </p>
            </div>

            {/* Divider */}
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#AEBBA3]/60 to-transparent" />

            {/* Mission */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#AEBBA3]">
                {lang === 'ar' ? 'رسالة' : 'Mission'}
              </p>

              <h3 className="text-2xl font-extrabold leading-[1.2] text-[#F2F0E8] sm:text-3xl">
                {mv.mission.heading}
              </h3>

              <p className="text-[#F2F0E8]/70 leading-[1.85] sm:text-lg">
                {mv.mission.text}
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
