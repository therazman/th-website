export type Locale = 'ro' | 'en';

export interface CvEntry {
  year: string | Record<Locale, string>;
  title: Record<Locale, string>;
  detail?: Record<Locale, string>;
}

/**
 * Configurare centrală a portofoliului.
 * Editează emailul, Instagram-ul, CV-ul și textele de pe pagina Despre direct aici.
 */
export const SITE = {
  name: 'Theodora Scurtu',
  url: 'https://www.theodorascurtu.com',
  tagline: {
    ro: 'Artă textilă · Design vestimentar · Obiect',
    en: 'Textile Art · Fashion Design · Object',
  },
  metaDescription: {
    ro: 'Portofoliu Theodora Scurtu — Design Vestimentar și Design Textil, Facultatea de Arte și Design. Expoziții, cercetare doctorală, ateliere și schițe.',
    en: 'Theodora Scurtu portfolio — Fashion Design and Textile Design, Faculty of Arts and Design. Exhibitions, PhD research, workshops, and sketches.',
  },
  contact: {
    // Înlocuiește cu adresa reală de email (ex. 'contact@theodorascurtu.com')
    email: '',
    instagram: 'https://www.instagram.com/theodora.scurtu/',
    instagramHandle: '@theodora.scurtu',
    // Când adaugi un CV PDF în folderul `public/cv-theodora-scurtu.pdf`, pune calea aici:
    cvPdfUrl: '',
    location: {
      ro: 'România',
      en: 'Romania',
    },
  },
  about: {
    intro: {
      ro: 'Theodora Scurtu activează în zona designului vestimentar și a artei textile, explorând relația dintre materialitate, structură, obiect și expresie contemporană.',
      en: 'Theodora Scurtu works across fashion design and textile art, exploring the relationship between materiality, structure, object, and contemporary expression.',
    },
    availability: {
      ro: 'Disponibilă pentru expoziții, proiecte curatoriale, rezidențe artistice și colaborări de design vestimentar și textil.',
      en: 'Available for exhibitions, curatorial projects, artistic residencies, and fashion or textile design collaborations.',
    },
    education: [
      {
        year: { ro: 'Doctorat', en: 'PhD' },
        title: {
          ro: 'Cercetare doctorală — Arte Vizuale / Design Textil',
          en: 'PhD Research — Visual Arts / Textile Design',
        },
        detail: {
          ro: 'Facultatea de Arte și Design',
          en: 'Faculty of Arts and Design',
        },
      },
      {
        year: { ro: 'Studii', en: 'Degree' },
        title: {
          ro: 'Design Vestimentar – Design Textil',
          en: 'Fashion Design – Textile Design',
        },
        detail: {
          ro: 'Facultatea de Arte și Design',
          en: 'Faculty of Arts and Design',
        },
      },
    ] satisfies CvEntry[],
    selectedExhibitions: [
      {
        year: '2023',
        title: {
          ro: 'Expoziție Viena',
          en: 'Vienna Exhibition',
        },
        detail: {
          ro: 'Viena, Austria',
          en: 'Vienna, Austria',
        },
      },
      {
        year: '2023',
        title: {
          ro: 'Expoziție Vâlcea',
          en: 'Vâlcea Exhibition',
        },
        detail: {
          ro: 'Vâlcea, România',
          en: 'Vâlcea, Romania',
        },
      },
      {
        year: '2023',
        title: {
          ro: 'Atelier ECOOP',
          en: 'ECOOP Workshop',
        },
      },
      {
        year: '2023',
        title: {
          ro: 'Atelier Richiș',
          en: 'Richiș Workshop',
        },
        detail: {
          ro: 'Richiș, Sibiu',
          en: 'Richiș, Sibiu',
        },
      },
    ] satisfies CvEntry[],
  },
} as const;
