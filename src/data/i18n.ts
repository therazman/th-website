import type { Locale } from './site';

export type ProjectCategory = 'exhibition' | 'phd' | 'workshop' | 'sketch';

export const UI = {
  ro: {
    nav: {
      works: 'Lucrări',
      about: 'Despre',
    },
    filters: {
      all: 'Toate',
      exhibition: 'Expoziții',
      phd: 'Doctorat',
      workshop: 'Ateliere',
      sketch: 'Schițe',
    },
    categorySingular: {
      exhibition: 'Expoziție',
      phd: 'Doctorat',
      workshop: 'Atelier',
      sketch: 'Schițe',
    },
    project: {
      backToWorks: 'Toate lucrările',
      previousProject: 'Proiectul anterior',
      nextProject: 'Proiectul următor',
      openImage: 'Deschide imaginea mărită',
      year: 'An',
      location: 'Loc',
      medium: 'Tehnică',
    },
    lightbox: {
      dialogLabel: 'Vizualizare lucrare',
      close: 'Închide',
      previous: 'Imaginea anterioară',
      next: 'Imaginea următoare',
    },
    about: {
      title: 'Despre',
      contactHeading: 'Contact & Colaborări',
      contactNote: 'Pentru expoziții, rezidențe sau colaborări comerciale:',
      contactPlaceholder: 'Datele de contact directe vor fi adăugate în curând.',
      downloadCv: 'Descarcă CV (PDF)',
      educationHeading: 'Studii',
      exhibitionsHeading: 'Expoziții & Ateliere selective',
    },
    notFound: {
      title: 'Pagina nu a fost găsită',
      description: 'Pagina căutată nu există sau a fost mutată.',
      backHome: 'Înapoi la portofoliu',
    },
    skipToContent: 'Sari la conținut',
    languageSwitchLabel: 'Schimbă limba în engleză',
  },
  en: {
    nav: {
      works: 'Works',
      about: 'About',
    },
    filters: {
      all: 'All',
      exhibition: 'Exhibitions',
      phd: 'PhD Research',
      workshop: 'Workshops',
      sketch: 'Sketches',
    },
    categorySingular: {
      exhibition: 'Exhibition',
      phd: 'PhD Research',
      workshop: 'Workshop',
      sketch: 'Sketches',
    },
    project: {
      backToWorks: 'All works',
      previousProject: 'Previous project',
      nextProject: 'Next project',
      openImage: 'Open full view',
      year: 'Year',
      location: 'Location',
      medium: 'Medium',
    },
    lightbox: {
      dialogLabel: 'Artwork viewer',
      close: 'Close',
      previous: 'Previous image',
      next: 'Next image',
    },
    about: {
      title: 'About',
      contactHeading: 'Contact & Inquiries',
      contactNote: 'For exhibitions, residencies, or commercial collaborations:',
      contactPlaceholder: 'Direct contact details coming soon.',
      downloadCv: 'Download CV (PDF)',
      educationHeading: 'Education',
      exhibitionsHeading: 'Selected Exhibitions & Workshops',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has been moved.',
      backHome: 'Back to portfolio',
    },
    skipToContent: 'Skip to content',
    languageSwitchLabel: 'Switch language to Romanian',
  },
} as const;

export function getHomePath(locale: Locale): string {
  return locale === 'en' ? '/en/' : '/';
}

export function getAboutPath(locale: Locale): string {
  return locale === 'en' ? '/en/about/' : '/despre/';
}

export function getProjectPath(locale: Locale, slug: string): string {
  return locale === 'en' ? `/en/works/${slug}/` : `/lucrari/${slug}/`;
}
