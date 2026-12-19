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

export const CLINIC_IMAGES = {
  logo: '/images/LOGO2.png',
  doctorWordmark: '/images/DR%20M.png',
  hero: '/images/hero-clinic.jpg',
  doctorCutout: '/images/dr.png',
  doctorPortrait: '/images/original/doctor-tharwat.jpg',
  smileBefore: '/images/cases/beforeimpletent.JPG',
  smileAfter: '/images/cases/afterimpletent.JPG',
  cases: {
    implantBefore: '/images/cases/beforeimpletent.JPG',
    implantAfter: '/images/cases/afterimpletent.JPG',
    cosmeticBefore: '/images/cases/beforeBeautification.jpeg',
    cosmeticAfter: '/images/cases/afterBeautification.jpeg',
    orthoBefore: '/images/cases/beforeorthodontics.jpeg',
    orthoAfter: '/images/cases/afterorthodontics.jpeg',
  },
  banners: [
    '/images/original/website-cover-1785245613396-1.jpg',
    '/images/original/website-gallery-1785079728615-2.jpg',
    '/images/original/website-gallery-1785079749256-3.jpg',
  ],
  services: {
    diagnostics:
      '/images/original/website-service-1784631968102-f91c1e78e4e3ceab51b08e6296d2e7d0.jpg',
    cosmetic:
      '/images/original/website-service-1784632004606-dentist-doing-oral-examination-patient-with-equipment-promote-safety-h.jpg',
    pediatric:
      '/images/original/website-service-1784632056637-dentist-examining-girl-s-teeth_392895-159127-320x213.jpg',
    jawImplants:
      '/images/original/website-service-1784632083107-shutterstock_142427935.jpg',
    whitening:
      '/images/original/website-service-1784632110047-shutterstock_77455267.jpg',
    orthodontics:
      '/images/original/website-service-1784632119651-shutterstock_124314160.jpg',
    dentalImplants:
      '/images/original/website-service-1784632170616-shutterstock_156787064.jpg',
    fixedProsthetics:
      '/images/original/website-service-1784632180064-shutterstock_227481766.jpg',
    oralSurgery:
      '/images/original/website-service-1784632214204-shutterstock_192351722.jpg',
    conservative:
      '/images/original/website-service-1784632358155-handsome-happy-young-man-sitting-medical-dentist-center-looking-camera.jpg',
  },
} as const;

export const SERVICE_IMAGE_MAP: Record<ServiceId, string> = {
  diagnostics: CLINIC_IMAGES.services.diagnostics,
  cosmetic: CLINIC_IMAGES.services.cosmetic,
  pediatric: CLINIC_IMAGES.services.pediatric,
  'jaw-implants': CLINIC_IMAGES.services.jawImplants,
  whitening: CLINIC_IMAGES.services.whitening,
  orthodontics: CLINIC_IMAGES.services.orthodontics,
  'dental-implants': CLINIC_IMAGES.services.dentalImplants,
  'fixed-prosthetics': CLINIC_IMAGES.services.fixedProsthetics,
  'oral-surgery': CLINIC_IMAGES.services.oralSurgery,
  conservative: CLINIC_IMAGES.services.conservative,
};

export function getServiceImage(serviceId: string): string {
  return SERVICE_IMAGE_MAP[serviceId as ServiceId] ?? CLINIC_IMAGES.hero;
}

export const IMAGE_MANIFEST = {
  ...CLINIC_IMAGES,
  serviceById: SERVICE_IMAGE_MAP,
} as const;
