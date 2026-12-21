export interface LocalizedText {
  ar: string;
  en: string;
}

export type ServiceId =
  | 'diagnostics'
  | 'cosmetic'
  | 'pediatric'
  | 'jaw-implants'
  | 'whitening'
  | 'orthodontics'
  | 'dental-implants'
  | 'fixed-prosthetics'
  | 'oral-surgery'
  | 'conservative';

export type ServiceCategoryId =
  | 'all'
  | 'cosmetic-implants'
  | 'treatment-surgery'
  | 'pediatric-ortho';

export type ServiceIconName =
  | 'ScanSearch'
  | 'Sparkles'
  | 'Baby'
  | 'Bone'
  | 'Sun'
  | 'Smile'
  | 'ShieldCheck'
  | 'Crown'
  | 'Stethoscope'
  | 'HeartHandshake';

export interface ServiceItem {
  id: ServiceId;
  category: Exclude<ServiceCategoryId, 'all'>;
  title: LocalizedText;
  shortDesc: LocalizedText;
  duration: LocalizedText;
  highlight: LocalizedText;
  iconName: ServiceIconName;
  imageKey: ServiceId;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: LocalizedText;
}

export interface BookingSlot {
  value: string;
  label: LocalizedText;
}

export interface DoctorCredential {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface ClinicStat {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
}

export interface PatientReview {
  id: string;
  author: LocalizedText;
  rating: number;
  date: LocalizedText;
  treatment: LocalizedText;
  text: LocalizedText;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface NavLinkItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export const CLINIC_INFO = {
  clinicName: {
    ar: 'عيادة د. محمد ثروت عمارة',
    en: 'Dr. Mohamed Tharwat Dental Care',
  },
  shortName: {
    ar: 'د. محمد ثروت عمارة',
    en: 'Dr. Mohamed Tharwat',
  },
  doctorTitle: {
    ar: 'د. محمد ثروت عمارة',
    en: 'Dr. Mohamed Tharwat Emara',
  },
  specialty: {
    ar: 'زراعة وتجميل وجراحة الفم والأسنان',
    en: 'Dental Implantology, Cosmetic & Oral Surgery',
  },
  heroBadge: {
    ar: 'رعاية طبية رقمية متكاملة للأسنان',
    en: 'Advanced Digital & Cosmetic Dental Care',
  },
  heroHeadline: {
    ar: 'ابتسامة صحية واثقة بأحدث تقنيات طب الأسنان',
    en: 'Precision Dental Care Crafted for a Confident, Natural Smile',
  },
  heroSubheadline: {
    ar: 'نجمع بين الخبرة الإكلينيكية الدقيقة وأحدث أجهزة التشخيص وزراعة وتجميل الأسنان في بيئة طبية هادئة ومعقمة بالكامل في بهبيت الحجارة.',
    en: 'Combining clinical precision, digital implantology, and gentle cosmetic dentistry inside a calm, hospital-grade sterilized clinic in Behbeit El-Hegara.',
  },
  doctorBio: {
    ar: 'د. محمد ثروت عمارة طبيب وجراح فم وأسنان متخصص في زراعة الأسنان الفورية، وتجميل الابتسامة الرقمي، وجراحات الفم الدقيقة. يعتمد في علاجه على التشخيص الشامل وخطط العلاج المخصصة لكل مريض لضمان نتائج طبيعية تدوم طويلًا بأقل قدر من الألم.',
    en: 'Dr. Mohamed Tharwat Emara specializes in digital dental implantology, aesthetic smile design, and minimally invasive oral surgery. His practice centers on thorough diagnostics and tailored treatment plans that deliver natural, long-lasting results with maximum patient comfort.',
  },
  clinicPhilosophy: {
    ar: 'نؤمن بأن زيارة طبيب الأسنان يجب أن تكون تجربة مطمئنة وشفافة؛ نبدأ بالاستماع الجيد وشرح خطة العلاج بوضوح، ونطبق بروتوكولات تعقيم صارمة في كل خطوة.',
    en: 'We believe every dental visit should feel calm and transparent—starting with attentive listening, clear treatment explanations, and strict autoclave sterilization at every step.',
  },
  address: {
    ar: 'بهبيت الحجارة - أمام مسجد عبدالمنعم رياض، الغربية',
    en: 'Behbeit El-Hegara, in front of Abdel Moneim Riad Mosque, Gharbia, Egypt',
  },
  shortLocation: {
    ar: 'بهبيت الحجارة، الغربية',
    en: 'Behbeit El-Hegara, Gharbia',
  },
  mobileDisplay: '01283446803',
  mobileHref: 'tel:+201283446803',
  landlineDisplay: '0402888121',
  landlineHref: 'tel:+2040288121',
  whatsappNumber: '201283446803',
  whatsappUrl: 'https://wa.me/201283446803',
  bookingSystemUrl: 'https://my.drcreative.net/book/THARWAT01',
  bookingEmbedUrl: 'https://my.drcreative.net/embed/book/THARWAT01',
  facebookUrl: 'https://www.facebook.com/Dr.M.Tharwat97',
  instagramUrl: 'https://www.instagram.com/drmohamedtharwat1',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr+Mohamed+Tharwat+%D8%AF%D9%83%D8%AA%D9%88%D8%B1+%D9%85%D8%AD%D9%85%D8%AF+%D8%AB%D8%B1%D9%88%D8%AA+%D8%B9%D9%85%D8%A7%D8%B1%D8%A9+%D8%A8%D9%87%D8%A8%D9%8A%D8%AA+%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D8%B1%D8%A9',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Dr+Mohamed+Tharwat+%D8%AF%D9%83%D8%AA%D9%88%D8%B1+%D9%85%D8%AD%D9%85%D8%AF+%D8%AB%D8%B1%D9%88%D8%AA+%D8%B9%D9%85%D8%A7%D8%B1%D8%A9+%D8%A8%D9%87%D8%A8%D9%8A%D8%AA+%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D8%B1%D8%A9&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr+Mohamed+Tharwat+%D8%AF%D9%83%D8%AA%D9%88%D8%B1+%D9%85%D8%AD%D9%85%D8%AF+%D8%AB%D8%B1%D9%88%D8%AA+%D8%B9%D9%85%D8%A7%D8%B1%D8%A9+%D8%A8%D9%87%D8%A8%D9%8A%D8%AA+%D8%A7%D9%84%D8%AD%D8%AC%D8%A7%D8%B1%D8%A9',
  workingHours: {
    ar: 'السبت – الخميس: 4:00 عصرًا – 11:00 مساءً، والجمعة إجازة',
    en: 'Sat – Thu: 4:00 PM – 11:00 PM · Closed Friday',
  },
  workingHoursShort: {
    ar: 'السبت – الخميس | 4:00 م – 11:00 م',
    en: 'Sat – Thu | 4:00 PM – 11:00 PM',
  },
  closedDayLabel: {
    ar: 'الجمعة: إجازة أسبوعية',
    en: 'Friday: Closed',
  },
  /** JS Date.getDay() index for Friday */
  closedDayIndex: 5,
  rating: '5.0',
  reviewCount: {
    ar: 'تقييم المرضى على جوجل',
    en: 'Verified Google Reviews',
  },
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'hero', href: '#hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', href: '/about', label: { ar: 'من نحن', en: 'About Us' } },
  { id: 'services', href: '#services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'children-gallery', href: '#children-gallery', label: { ar: 'معرض الأطفال', en: 'Children Gallery' } },
  { id: 'before-after', href: '#before-after', label: { ar: 'قبل وبعد', en: 'Results' } },
  { id: 'reviews', href: '#reviews', label: { ar: 'التقييمات', en: 'Reviews' } },
  { id: 'faq', href: '#faq', label: { ar: 'الأسئلة الشائعة', en: 'FAQ' } },
  { id: 'booking', href: '#booking', label: { ar: 'احجز الآن', en: 'Book Now' } },
];

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All Services' } },
  { id: 'cosmetic-implants', label: { ar: 'تجميل وزراعة', en: 'Cosmetic & Implants' } },
  { id: 'treatment-surgery', label: { ar: 'علاج وجراحة', en: 'Restorative & Surgery' } },
  { id: 'pediatric-ortho', label: { ar: 'أطفال وتقويم', en: 'Kids & Ortho' } },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'dental-implants',
    category: 'cosmetic-implants',
    title: {
      ar: 'زراعة الأسنان',
      en: 'Dental Implants',
    },
    shortDesc: {
      ar: 'تعويض الأسنان المفقودة بغرسات تيتانيوم معتمدة عالميًا وتيجان زيركون مطابقة للون الطبيعي دون برد للأسنان المجاورة.',
      en: 'Permanent replacement of missing teeth using certified titanium implants and shade-matched zirconia crowns without touching adjacent teeth.',
    },
    duration: { ar: '60 دقيقة', en: '60 min' },
    highlight: { ar: 'غرسات ألمانية وسويسرية معتمدة', en: 'Certified global implants' },
    iconName: 'ShieldCheck',
    imageKey: 'dental-implants',
  },
  {
    id: 'cosmetic',
    category: 'cosmetic-implants',
    title: {
      ar: 'تجميل الأسنان',
      en: 'Cosmetic Dentistry',
    },
    shortDesc: {
      ar: 'تصميم الابتسامة وعدسات الفينيرز والإيماكس والتبييض الطبي لإبراز جمال أسنانك بتناغم طبيعي يدوم طويلًا.',
      en: 'Bespoke smile design, porcelain veneers, E-max restorations, and clinical whitening crafted to harmonize naturally with your features.',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45–60 min' },
    highlight: { ar: 'فينيرز وإيماكس وتصميم ابتسامة', en: 'Veneers & natural smile design' },
    iconName: 'Sparkles',
    imageKey: 'cosmetic',
  },
  {
    id: 'orthodontics',
    category: 'pediatric-ortho',
    title: {
      ar: 'تقويم الأسنان',
      en: 'Orthodontics',
    },
    shortDesc: {
      ar: 'تقويم معدني وشفاف بأحدث البروتوكولات لتصحيح اصطفاف الأسنان وإطباق الفكين للبالغين والمراهقين بدقة عالية.',
      en: 'Modern fixed braces and discreet clear aligners to correct alignment and bite harmony for teens and adults.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'تقويم شفاف ومعدني بمتابعة دقيقة', en: 'Clear aligners & fixed braces' },
    iconName: 'Smile',
    imageKey: 'orthodontics',
  },
  {
    id: 'fixed-prosthetics',
    category: 'cosmetic-implants',
    title: {
      ar: 'التركيبات الثابتة',
      en: 'Fixed Prosthetics',
    },
    shortDesc: {
      ar: 'تيجان وجسور زيركون وإيماكس عالية المتانة والشفافية لحماية الأسنان الضعيفة واستعادة القوة والمظهر الطبيعي.',
      en: 'High-strength zirconia and all-ceramic crowns and bridges engineered for seamless shade matching and lasting durability.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'زيركون وإيماكس بمطابقة لونية دقيقة', en: 'Precision zirconia & E-max' },
    iconName: 'Crown',
    imageKey: 'fixed-prosthetics',
  },
  {
    id: 'diagnostics',
    category: 'treatment-surgery',
    title: {
      ar: 'الأشعة والتشخيص',
      en: 'Digital X-Ray & Diagnostics',
    },
    shortDesc: {
      ar: 'فحص سريري دقيق وأشعة رقمية لتقييم صحة الأسنان واللثة ووضع خطة علاجية واضحة ومفصلة.',
      en: 'Detailed clinical examination and digital imaging to assess tooth and gum health with a clear treatment plan.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'خطة علاج رقمية واضحة', en: 'Digital treatment roadmap' },
    iconName: 'ScanSearch',
    imageKey: 'diagnostics',
  },
  {
    id: 'jaw-implants',
    category: 'cosmetic-implants',
    title: {
      ar: 'زراعة وتطعيم عظام الفك',
      en: 'Jaw & Bone Grafting',
    },
    shortDesc: {
      ar: 'إعادة بناء وتدعيم عظام الفك ورفع الجيوب الأنفية لتهيئة أساس قوي وآمن لزراعة الأسنان.',
      en: 'Advanced bone augmentation and sinus lift procedures to rebuild jaw volume for secure, lasting dental implants.',
    },
    duration: { ar: '60 – 90 دقيقة', en: '60–90 min' },
    highlight: { ar: 'تأهيل دقيق لحالات الزراعة', en: 'Precision implant foundation' },
    iconName: 'Bone',
    imageKey: 'jaw-implants',
  },
  {
    id: 'whitening',
    category: 'cosmetic-implants',
    title: {
      ar: 'تبييض الأسنان بالليزر',
      en: 'Laser Teeth Whitening',
    },
    shortDesc: {
      ar: 'تفتيح آمن وفعّال لدرجات متعددة في جلسة واحدة مع حماية كاملة لمينا الأسنان واللثة.',
      en: 'Safe, single-visit in-clinic whitening delivering noticeably brighter teeth while protecting enamel and gums.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'نتيجة فورية وآمنة للمينا', en: 'Instant enamel-safe glow' },
    iconName: 'Sun',
    imageKey: 'whitening',
  },
  {
    id: 'pediatric',
    category: 'pediatric-ortho',
    title: {
      ar: 'طب أسنان الأطفال',
      en: 'Pediatric Dentistry',
    },
    shortDesc: {
      ar: 'رعاية لطيفة مخصصة للأطفال تشمل علاج التسوس، جلسات الفلورايد الوقائية، ومتابعة نمو الأسنان.',
      en: 'Gentle, kid-friendly care covering cavity treatment, fluoride protection, and healthy jaw development monitoring.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'تعامل لطيف بدون خوف', en: 'Calm, fear-free visits' },
    iconName: 'Baby',
    imageKey: 'pediatric',
  },
  {
    id: 'oral-surgery',
    category: 'treatment-surgery',
    title: {
      ar: 'جراحة الفم وضرس العقل',
      en: 'Oral & Wisdom Tooth Surgery',
    },
    shortDesc: {
      ar: 'خلع جراحي دقيق لضروس العقل المدفونة وعلاج التكيسات تحت تخدير موضعي مريح وتعقيم كامل.',
      en: 'Minimally invasive extraction of impacted wisdom teeth and minor oral surgeries under comfortable local anesthesia.',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45–60 min' },
    highlight: { ar: 'جراحة دقيقة وتعافٍ أسرع', en: 'Gentle recovery protocol' },
    iconName: 'Stethoscope',
    imageKey: 'oral-surgery',
  },
  {
    id: 'conservative',
    category: 'treatment-surgery',
    title: {
      ar: 'العلاج التحفظي وعلاج الجذور',
      en: 'Restorative & Root Canal Care',
    },
    shortDesc: {
      ar: 'علاج عصب بأحدث أجهزة الروتاري وحشوات كمبوزيت بلون السن الطبيعي لإنقاذ الأسنان بدون ألم.',
      en: 'Modern rotary endodontics and tooth-colored composite fillings designed to save natural teeth comfortably.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'علاج عصب بأجهزة الروتاري', en: 'Rotary painless endodontics' },
    iconName: 'HeartHandshake',
    imageKey: 'conservative',
  },
];

export const BOOKING_SLOTS: readonly BookingSlot[] = [
  { value: '16:00', label: { ar: '4:00 م', en: '4:00 PM' } },
  { value: '16:30', label: { ar: '4:30 م', en: '4:30 PM' } },
  { value: '17:00', label: { ar: '5:00 م', en: '5:00 PM' } },
  { value: '17:30', label: { ar: '5:30 م', en: '5:30 PM' } },
  { value: '18:00', label: { ar: '6:00 م', en: '6:00 PM' } },
  { value: '18:30', label: { ar: '6:30 م', en: '6:30 PM' } },
  { value: '19:00', label: { ar: '7:00 م', en: '7:00 PM' } },
  { value: '19:30', label: { ar: '7:30 م', en: '7:30 PM' } },
  { value: '20:00', label: { ar: '8:00 م', en: '8:00 PM' } },
  { value: '20:30', label: { ar: '8:30 م', en: '8:30 PM' } },
  { value: '21:00', label: { ar: '9:00 م', en: '9:00 PM' } },
  { value: '21:30', label: { ar: '9:30 م', en: '9:30 PM' } },
  { value: '22:00', label: { ar: '10:00 م', en: '10:00 PM' } },
  { value: '22:30', label: { ar: '10:30 م', en: '10:30 PM' } },
];

export const DOCTOR_CREDENTIALS: readonly DoctorCredential[] = [
  {
    id: 'implantology',
    title: {
      ar: 'خبرة متقدمة في زراعة الأسنان',
      en: 'Advanced Dental Implantology',
    },
    detail: {
      ar: 'تخطيط رقمي دقيق للزراعة الفورية والتقليدية وتطعيم عظام الفك.',
      en: 'Digital planning for immediate and conventional implants plus jaw grafting.',
    },
  },
  {
    id: 'cosmetic-smile',
    title: {
      ar: 'تجميل الابتسامة والتركيبات الثابتة',
      en: 'Aesthetic Smile Design & Prosthetics',
    },
    detail: {
      ar: 'عدسات إيماكس وزيركون عالية الدقة تحافظ على البنية الطبيعية للأسنان.',
      en: 'Conservative E-max veneers and zirconia crowns preserving natural tooth structure.',
    },
  },
  {
    id: 'sterilization',
    title: {
      ar: 'معايير تعقيم طبية صارمة',
      en: 'Hospital-Grade Sterilization',
    },
    detail: {
      ar: 'أجهزة أوتوكلاف حديثة وأدوات مغلفة ومعقمة بالكامل لكل مريض على حدة.',
      en: 'Class-B autoclave cycles and individually sealed sterile instruments for every patient.',
    },
  },
  {
    id: 'painless-care',
    title: {
      ar: 'رعاية لطيفة بأقل قدر من الألم',
      en: 'Gentle, Pain-Minimized Care',
    },
    detail: {
      ar: 'بروتوكولات تخدير مريحة وأجهزة علاج جذور حديثة لتجربة خالية من القلق.',
      en: 'Comfortable local anesthesia protocols and rotary endodontics for stress-free visits.',
    },
  },
];

export const CLINIC_STATS: readonly ClinicStat[] = [
  {
    id: 'patients',
    value: { ar: '+3,500', en: '3,500+' },
    label: { ar: 'مريض سعيد بابتسامته', en: 'Happy Patients' },
  },
  {
    id: 'services',
    value: { ar: '4', en: '4' },
    label: { ar: 'تخصصات رئيسية متكاملة', en: 'Core Dental Specialties' },
  },
  {
    id: 'sterilization',
    value: { ar: '100%', en: '100%' },
    label: { ar: 'التزام بمعايير التعقيم', en: 'Sterilization Standard' },
  },
  {
    id: 'rating',
    value: { ar: '5.0', en: '5.0' },
    label: { ar: 'تقييم المرضى على جوجل', en: 'Google Rating' },
  },
];

export const REVIEWS: readonly PatientReview[] = [
  {
    id: 'mahmoud-ayman',
    author: { ar: 'محمود أيمن', en: 'Mahmoud Ayman' },
    rating: 5,
    date: { ar: 'تقييم موثق على جوجل', en: 'Verified Google Review' },
    treatment: { ar: 'علاج الأسنان والمتابعة', en: 'Dental Treatment & Care' },
    text: {
      ar: 'ما شاء الله دكتور ممتاز جدًا وأسلوبه راقي وبيشرح كل حاجة بهدوء، والعيادة نظيفة ومعقمة جدًا. تجربة مريحة جدًا وأنصح به بشدة.',
      en: 'An outstanding doctor with a calm, reassuring manner who explains every step clearly. The clinic is spotless and well-sterilized—highly recommended.',
    },
    verified: true,
  },
  {
    id: 'ahmed-ibrahim',
    author: { ar: 'أحمد إبراهيم', en: 'Ahmed Ibrahim' },
    rating: 5,
    date: { ar: 'تقييم موثق على جوجل', en: 'Verified Google Review' },
    treatment: { ar: 'حشو عصب وتركيبات', en: 'Root Canal & Prosthetics' },
    text: {
      ar: 'من أفضل دكاترة الأسنان اللي تعاملت معاهم، إيده خفيفة جدًا ومفيش أي ألم أثناء الشغل والنتيجة ممتازة ومواعيده مظبوطة.',
      en: 'One of the best dentists I have ever visited. Very gentle touch with zero pain during the procedure, great final results, and punctual appointments.',
    },
    verified: true,
  },
  {
    id: 'sara-el-sayed',
    author: { ar: 'سارة السيد', en: 'Sara El-Sayed' },
    rating: 5,
    date: { ar: 'منذ شهرين', en: '2 months ago' },
    treatment: { ar: 'تبييض وتجميل الأسنان', en: 'Whitening & Cosmetics' },
    text: {
      ar: 'عملت تبييض وتجميل للأسنان الأمامية والنتيجة طبيعية جدًا ومشرقة بدون أي حساسية. شكرًا د. محمد على الاهتمام بالتفاصيل.',
      en: 'Had laser whitening and front-tooth cosmetic work done—the result looks completely natural and bright with no sensitivity. Thank you Dr. Mohamed for the attention to detail.',
    },
    verified: true,
  },
  {
    id: 'khaled-mansour',
    author: { ar: 'خالد منصور', en: 'Khaled Mansour' },
    rating: 5,
    date: { ar: 'منذ 3 أشهر', en: '3 months ago' },
    treatment: { ar: 'زراعة الأسنان', en: 'Dental Implants' },
    text: {
      ar: 'كنت قلقان جدًا من زراعة الأسنان، لكن د. محمد طمّني وشرح كل خطوة، والعملية تمت بسلاسة تامة والنتيجة ممتازة بفضل الله.',
      en: 'I was quite anxious about getting a dental implant, but Dr. Mohamed walked me through every step calmly. The procedure went smoothly and the outcome is excellent.',
    },
    verified: true,
  },
  {
    id: 'mariam-ahmed', author: { ar: 'مريم أحمد', en: 'Mariam Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'تجربة ممتازة، اهتمام كبير بالتفاصيل وشرح خطوات العلاج بطريقة واضحة ومريحة.', en: 'Excellent experience, great attention to detail, and clear, reassuring explanations of each treatment step.' }, verified: false,
  },
  {
    id: 'ahmed-mahmoud', author: { ar: 'أحمد محمود', en: 'Ahmed Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'دكتور محترم ومتعاون جدًا، والاهتمام براحة المريض واضح من أول زيارة.', en: 'A respectful and highly cooperative doctor, with clear attention to patient comfort from the first visit.' }, verified: false,
  },
  {
    id: 'sara-mohamed', author: { ar: 'سارة محمد', en: 'Sara Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تنظيم ورعاية', en: 'Organization & Care' },
    text: { ar: 'تجربة مميزة وتنظيم ممتاز، والشرح كان واضحًا لكل تفاصيل العلاج.', en: 'A wonderful experience with excellent organization and clear explanations for every detail of the treatment.' }, verified: false,
  },
  {
    id: 'omar-khaled', author: { ar: 'عمر خالد', en: 'Omar Khaled' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة علاجية', en: 'Treatment Experience' },
    text: { ar: 'أسلوب راقٍ واهتمام بالتفاصيل، وتجربة العيادة كانت مريحة.', en: 'A professional manner and great attention to detail, with a comfortable overall clinic experience.' }, verified: false,
  },
  {
    id: 'norhan-ali', author: { ar: 'نورهان علي', en: 'Norhan Ali' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'النظافة والتنظيم', en: 'Cleanliness & Organization' },
    text: { ar: 'اهتمام كبير بالنظافة والتنظيم والتعامل الراقي.', en: 'Strong attention to cleanliness, organization, and courteous service.' }, verified: false,
  },
  {
    id: 'youssef-ibrahim', author: { ar: 'يوسف إبراهيم', en: 'Youssef Ibrahim' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الخطة العلاجية', en: 'Treatment Plan' },
    text: { ar: 'شرح واضح للحالة وخطة العلاج، مع اهتمام بالإجابة عن كل الاستفسارات.', en: 'A clear explanation of the condition and treatment plan, with care taken to answer every question.' }, verified: false,
  },
  {
    id: 'mennatallah-hassan', author: { ar: 'منة الله حسن', en: 'Mennatallah Hassan' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'تجربة لطيفة وتعامل محترم واهتمام براحة المريض.', en: 'A pleasant experience, respectful interaction, and attentive patient comfort.' }, verified: false,
  },
  {
    id: 'mostafa-samir', author: { ar: 'مصطفى سمير', en: 'Mostafa Samir' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية الطبية', en: 'Medical Care' },
    text: { ar: 'مستوى احترافي واهتمام واضح بأدق التفاصيل.', en: 'A highly professional level of care with clear attention to the smallest details.' }, verified: false,
  },
  {
    id: 'aya-mohamed', author: { ar: 'آية محمد', en: 'Aya Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'من التجارب المميزة، أسلوب التعامل هادئ ومريح جدًا.', en: 'One of the most remarkable experiences, with a calm and very reassuring manner.' }, verified: false,
  },
  {
    id: 'karim-ahmed', author: { ar: 'كريم أحمد', en: 'Karim Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'التشخيص والعلاج', en: 'Diagnosis & Treatment' },
    text: { ar: 'تنظيم ممتاز وشرح مبسط لكل خطوة قبل بدء العلاج.', en: 'Excellent organization and simple explanations for each step before treatment begins.' }, verified: false,
  },
  {
    id: 'basant-mahmoud', author: { ar: 'بسنت محمود', en: 'Basant Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية والمتابعة', en: 'Care & Follow-up' },
    text: { ar: 'اهتمام وذوق في التعامل، وتجربة مريحة من البداية للنهاية.', en: 'Thoughtful and courteous service, with a comfortable experience from start to finish.' }, verified: false,
  },
  {
    id: 'mohamed-adel', author: { ar: 'محمد عادل', en: 'Mohamed Adel' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الاستشارة والعلاج', en: 'Consultation & Treatment' },
    text: { ar: 'دكتور متعاون وبيشرح كل التفاصيل بطريقة سهلة ومفهومة.', en: 'A cooperative doctor who explains every detail in an easy, understandable way.' }, verified: false,
  },
  {
    id: 'rana-mostafa', author: { ar: 'رنا مصطفى', en: 'Rana Mostafa' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية الطبية', en: 'Medical Care' },
    text: { ar: 'اهتمام كبير بالمريض وحرص على تقديم رعاية طبية جيدة.', en: 'Strong patient attention and genuine care in providing good medical service.' }, verified: false,
  },
  {
    id: 'abdelrahman-hassan', author: { ar: 'عبد الرحمن حسن', en: 'Abdelrahman Hassan' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تنظيم واستفسارات', en: 'Organization & Questions' },
    text: { ar: 'تجربة منظمة وتعامل احترافي واهتمام بالاستفسارات.', en: 'A well-organized experience, professional interaction, and attentive answers to questions.' }, verified: false,
  },
  {
    id: 'dina-ashraf', author: { ar: 'دينا أشرف', en: 'Dina Ashraf' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'أسلوب راقٍ واهتمام بالتفاصيل، والعيادة مريحة ومنظمة.', en: 'A polished manner and attention to detail, in a comfortable and organized clinic.' }, verified: false,
  },
  {
    id: 'mahmoud-tarek', author: { ar: 'محمود طارق', en: 'Mahmoud Tarek' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'المتابعة والعلاج', en: 'Care & Treatment' },
    text: { ar: 'شرح دقيق للحالة واهتمام براحة المريض طوال الزيارة.', en: 'A precise explanation of the condition and consistent attention to patient comfort throughout the visit.' }, verified: false,
  },
  {
    id: 'malak-ahmed', author: { ar: 'ملك أحمد', en: 'Malak Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'النظافة والرعاية', en: 'Cleanliness & Care' },
    text: { ar: 'تجربة مميزة وتعامل لطيف واهتمام واضح بالنظافة.', en: 'A wonderful experience, kind interaction, and clear attention to cleanliness.' }, verified: false,
  },
  {
    id: 'islam-mohamed', author: { ar: 'إسلام محمد', en: 'Islam Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الخيارات العلاجية', en: 'Treatment Options' },
    text: { ar: 'احترافية في التعامل ووضوح في شرح خيارات العلاج.', en: 'Professional interaction and clear explanations of treatment options.' }, verified: false,
  },
  {
    id: 'farah-khaled', author: { ar: 'فرح خالد', en: 'Farah Khaled' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الاستفسارات والعلاج', en: 'Questions & Treatment' },
    text: { ar: 'تجربة مريحة واهتمام كبير بالتفاصيل والاستفسارات.', en: 'A comfortable experience with careful attention to details and questions.' }, verified: false,
  },
  {
    id: 'ziad-mahmoud', author: { ar: 'زياد محمود', en: 'Ziad Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'مراحل العلاج', en: 'Treatment Stages' },
    text: { ar: 'تعامل محترم وتنظيم جيد وشرح واضح لكل مراحل العلاج.', en: 'Respectful interaction, good organization, and clear explanations for every treatment stage.' }, verified: false,
  },
];

export const FAQS: readonly FaqItem[] = [
  {
    id: 'implants',
    question: {
      ar: 'هل زراعة الأسنان مؤلمة وكم تستغرق من الوقت؟',
      en: 'Are dental implants painful, and how long does the process take?',
    },
    answer: {
      ar: 'تتم زراعة الأسنان تحت تخدير موضعي دقيق فلا يشعر المريض بألم أثناء الإجراء، وتستغرق الجلسة عادةً من 45 إلى 60 دقيقة، بينما يحتاج التئام العظم حول الغرسة من شهرين إلى ثلاثة أشهر قبل التركيب النهائي.',
      en: 'Dental implants are placed under effective local anesthesia so the procedure is comfortable and pain-free. Placement typically takes 45–60 minutes, followed by 2–3 months of bone integration before attaching the final crown.',
    },
  },
  {
    id: 'painless',
    question: {
      ar: 'كيف تتعامل العيادة مع مرضى الخوف من طبيب الأسنان؟',
      en: 'How does the clinic help patients who feel anxious about dental visits?',
    },
    answer: {
      ar: 'نخصص وقتًا كافيًا للاستماع والشرح المسبق لكل خطوة، ونستخدم تخديرًا سطحيًا قبل التخدير الموضعي مع أجهزة حديثة هادئة لتقليل الانزعاج وضمان جلسة مريحة ومطمئنة.',
      en: 'We take time to explain each step before starting, apply topical numbing gel prior to local anesthesia, and use quiet modern instruments to ensure a calm, stress-free experience.',
    },
  },
  {
    id: 'whitening',
    question: {
      ar: 'هل تبييض الأسنان بالليزر يضر بمينا الأسنان؟',
      en: 'Does laser teeth whitening damage tooth enamel?',
    },
    answer: {
      ar: 'عند إجرائه تحت إشراف الطبيب وبمواد طبية معتمدة لا يضر تبييض الليزر بمينا الأسنان. نقوم بفحص الأسنان واللثة أولًا وتطبيق طبقة حماية للثة لضمان نتيجة آمنة وطبيعية.',
      en: 'When performed professionally with certified medical gels, laser whitening does not harm enamel. We examine your teeth first and apply a protective gum barrier for a safe, radiant result.',
    },
  },
  {
    id: 'sterilization',
    question: {
      ar: 'ما هي معايير التعقيم المتبعة داخل العيادة؟',
      en: 'What sterilization protocols are followed at the clinic?',
    },
    answer: {
      ar: 'نطبق بروتوكول تعقيم شامل يعتمد على أجهزة الأوتوكلاف الحديثة وتغليف الأدوات بشكل فردي لكل مريض، بالإضافة إلى استخدام مستلزمات أحادية الاستخدام وتطهير الأسطح بين كل حالة وأخرى.',
      en: 'Every reusable instrument is cleaned, individually pouched, and sterilized in a medical autoclave, alongside single-use disposables and full surface disinfection between patients.',
    },
  },
  {
    id: 'booking',
    question: {
      ar: 'كيف يمكنني حجز موعد وما هي مواعيد العمل الرسمية؟',
      en: 'How do I book an appointment, and what are the clinic working hours?',
    },
    answer: {
      ar: 'يمكنك الحجز مباشرة من خلال نموذج الحجز بالموقع واختيار الخدمة والوقت المناسب ثم تأكيده عبر واتساب، أو الاتصال على 01283446803. مواعيد العمل من السبت إلى الخميس من 4:00 عصرًا حتى 11:00 مساءً، والجمعة إجازة.',
      en: 'You can book directly through the website form and confirm via WhatsApp, or call 01283446803. Clinic hours are Saturday to Thursday, 4:00 PM to 11:00 PM (closed on Fridays).',
    },
  },
  {
    id: 'pediatric',
    question: {
      ar: 'من أي عمر ينصح بزيارة طبيب أسنان الأطفال؟',
      en: 'At what age should children start visiting the dentist?',
    },
    answer: {
      ar: 'ينصح بأول زيارة دورية للطفل عند عمر 3 سنوات أو عند ظهور أول تسوس، للمتابعة الوقائية وتطبيق جلسات الفلورايد وتعويد الطفل على العيادة بطريقة لطيفة ومحببة.',
      en: 'We recommend a child’s first checkup around age 3—or earlier if any spots appear—for preventive fluoride care and to build positive, fear-free dental habits early on.',
    },
  },
];

export interface BeforeAfterCase {
  id: string;
  serviceId: ServiceId;
  tabLabel: LocalizedText;
  beforeImage: string;
  afterImage: string;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  caseTitle: LocalizedText;
  clinicalNote: LocalizedText;
  treatmentDuration: LocalizedText;
  procedures: {
    ar: readonly string[];
    en: readonly string[];
  };
  ctaLabel: LocalizedText;
}

export const BEFORE_AFTER_DATA = {
  badge: {
    ar: 'حالات حقيقية موثقة من العيادة',
    en: 'Real Clinical Cases',
  },
  title: {
    ar: 'نتائج قبل وبعد العلاج',
    en: 'Before & After Clinical Results',
  },
  subtitle: {
    ar: 'تصفّح حالاتنا الحقيقية واسحب المؤشر لمقارنة النتيجة قبل وبعد العلاج بدقة ووضوح.',
    en: 'Browse our real clinic cases and drag the slider to compare the transformation before and after treatment.',
  },
  cases: [
    {
      id: 'case-implants',
      serviceId: 'dental-implants',
      tabLabel: { ar: 'حالة زراعة الأسنان', en: 'Dental Implant Case' },
      beforeImage: '/images/cases/beforeimpletent.webp',
      afterImage: '/images/cases/afterimpletent.webp',
      beforeLabel: { ar: 'قبل التركيب', en: 'Before Crown' },
      afterLabel: { ar: 'بعد الزراعة', en: 'After Implant' },
      beforeAlt: {
        ar: 'حالة زراعة الأسنان قبل تثبيت تاج الزيركون النهائي',
        en: 'Dental implant site with sculpted gum contour before final zirconia crown',
      },
      afterAlt: {
        ar: 'حالة زراعة الأسنان بعد تثبيت تاج الزيركون النهائي',
        en: 'Completed dental implant restoration with shade-matched zirconia crown',
      },
      caseTitle: {
        ar: 'تعويض ضرس مفقود بزراعة الأسنان وتاج زيركون',
        en: 'Single Molar Replacement with Dental Implant & Zirconia Crown',
      },
      clinicalNote: {
        ar: 'حالة زراعة أسنان حقيقية تم فيها تثبيت غرسة تيتانيوم عالية الدقة وتشكيل بروفايل اللثة بشكل مثالي ثم تركيب تاج زيركون مطابق تمامًا للون وشكل الأسنان المجاورة دون الحاجة لبرد أي أسنان سليمة.',
        en: 'A real clinic implant case restoring a missing molar using a precision titanium implant, sculpted soft-tissue emergence profile, and a shade-matched zirconia crown—preserving adjacent natural teeth untouched.',
      },
      treatmentDuration: {
        ar: 'زراعة + تركيب نهائي',
        en: 'Implant + Final Crown',
      },
      procedures: {
        ar: [
          'زراعة غرسة تيتانيوم بدون برد للأسنان المجاورة',
          'تشكيل صحي ودقيق للثة المحيطة بالزرعة',
          'تركيبة زيركون نهائية مطابقة للون الطبيعي',
        ],
        en: [
          'Precision titanium implant with zero adjacent tooth prep',
          'Healthy soft-tissue emergence profile sculpting',
          'Custom shade-matched final zirconia crown',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة زراعة الأسنان',
        en: 'Book an Implant Consultation',
      },
    },
    {
      id: 'case-cosmetic',
      serviceId: 'cosmetic',
      tabLabel: { ar: 'حالة تجميل الأسنان', en: 'Cosmetic Smile Case' },
      beforeImage: '/images/cases/beforebeautification.webp',
      afterImage: '/images/cases/afterbeautification.webp',
      beforeLabel: { ar: 'قبل التجميل', en: 'Before' },
      afterLabel: { ar: 'بعد التجميل', en: 'After' },
      beforeAlt: {
        ar: 'حالة تجميل الأسنان قبل العلاج',
        en: 'Cosmetic dentistry case before treatment',
      },
      afterAlt: {
        ar: 'حالة تجميل الأسنان بعد العلاج',
        en: 'Cosmetic dentistry case after treatment',
      },
      caseTitle: {
        ar: 'تجميل الابتسامة وتناسق الأسنان الأمامية',
        en: 'Anterior Smile Design & Aesthetic Restoration',
      },
      clinicalNote: {
        ar: 'تحسين تناسق ولون الأسنان الأمامية بخطة تجميلية محافظة تمنح ابتسامة مشرقة وطبيعية متناسقة مع ملامح الوجه.',
        en: 'Conservative cosmetic enhancement improving anterior tooth shade, symmetry, and edge harmony for a natural radiant smile.',
      },
      treatmentDuration: {
        ar: 'جلستان علاجيتان',
        en: '2 Clinic Visits',
      },
      procedures: {
        ar: [
          'تصميم رقمي لتناسق الابتسامة',
          'معالجة التصبغات وتفاوت الحواف',
          'نتيجة طبيعية عالية الثبات واللمعان',
        ],
        en: [
          'Digital smile harmony planning',
          'Shade and incisal edge refinement',
          'Natural, lasting lifelike finish',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة تجميل الأسنان',
        en: 'Book a Cosmetic Consultation',
      },
    },
    {
      id: 'case-orthodontics',
      serviceId: 'orthodontics',
      tabLabel: { ar: 'حالة تقويم الأسنان', en: 'Orthodontics Case' },
      beforeImage: '/images/cases/beforeorthodontics.webp',
      afterImage: '/images/cases/afterorthodontics.webp',
      beforeLabel: { ar: 'قبل التقويم', en: 'Before' },
      afterLabel: { ar: 'بعد التقويم', en: 'After' },
      beforeAlt: {
        ar: 'حالة تقويم الأسنان قبل العلاج',
        en: 'Orthodontic case before treatment',
      },
      afterAlt: {
        ar: 'حالة تقويم الأسنان بعد العلاج',
        en: 'Orthodontic case after treatment',
      },
      caseTitle: {
        ar: 'تقويم الأسنان وتصحيح اصطفاف وإطباق الفكين',
        en: 'Orthodontic Alignment & Bite Correction',
      },
      clinicalNote: {
        ar: 'حالة تقويم أسنان حقيقية تم فيها تصحيح تزاحم الأسنان واستعادة الإطباق الصحي المتناسق بابتسامة متوازنة وطبيعية.',
        en: 'A real clinic orthodontic case correcting dental crowding and bite harmony for a balanced, healthy smile.',
      },
      treatmentDuration: {
        ar: 'خطة تقويم متكاملة',
        en: 'Complete Ortho Plan',
      },
      procedures: {
        ar: [
          'تخطيط دقيق لحركة الأسنان والإطباق',
          'متابعة دورية منتظمة طوال فترة التقويم',
          'تثبيت نهائي للحفاظ على النتيجة',
        ],
        en: [
          'Precision orthodontic movement planning',
          'Regular follow-up adjustments',
          'Final retention to maintain alignment',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة تقويم الأسنان',
        en: 'Book an Orthodontics Consultation',
      },
    },
  ] as readonly BeforeAfterCase[],
} as const;

export const VALID_SERVICE_IDS: ReadonlySet<string> = new Set(
  SERVICES.map((service) => service.id)
);
