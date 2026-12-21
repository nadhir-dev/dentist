export type SocialId = "instagram" | "facebook";

/**
 * Shared, locale-independent clinic data.
 *
 * TODO(real-data): every value below is placeholder copy carried over from the
 * design file. Replace with the clinic's real contact details before launch.
 * TODO(booking): the appointment handoff (WhatsApp number, booking flow) is
 * intentionally not wired in phase 1. See the booking form component.
 */
export const clinicContact = {
  phoneDisplay: "+213 21 60 48 92",
  phoneHref: "tel:+21321604892",
  email: "hello@sidrasmiles.dz",
  emailHref: "mailto:hello@sidrasmiles.dz",
  /** TODO(real-data): add real profile URLs when available. */
  socials: {
    instagram: null,
    facebook: null,
  } satisfies Record<SocialId, string | null>,
};

export const imagePaths = {
  heroTooth: "/images/hero-tooth.webp",
  aboutClinic: "/images/about-clinic.webp",
  serviceOrthodontics: "/images/service-orthodontics.webp",
  serviceImplants: "/images/service-implants.webp",
  serviceWhitening: "/images/service-whitening.webp",
  serviceSurgery: "/images/service-surgery.webp",
  doctorKarim: "/images/doctor-karim.webp",
  doctorLina: "/images/doctor-lina.webp",
  doctorSara: "/images/doctor-sara.webp",
  testimonialAfter: "/images/testimonial-after.webp",
  testimonialBefore: "/images/testimonial-before.webp",
  patientYasmine: "/images/patient-yasmine.webp",
} as const;
