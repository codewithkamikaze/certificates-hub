export type Lang = 'en' | 'de';
export type CertCategory = 'all' | 'programming' | 'academic' | 'language';

export interface Certificate {
  id: string;
  category: Exclude<CertCategory, 'all'>;
  date: string;
  docLangBadge?: string;
  fileUrl: string;
  fileName: string;
  content: {
    en: {
      title: string;
      issuer: string;
      description: string;
      tags: string[];
    };
    de: {
      title: string;
      issuer: string;
      description: string;
      tags: string[];
    };
  };
}

export const profileConfig = {
  name: 'Khalil Arian',
  role: {
    en: 'Frontend Developer • React & Next.js',
    de: 'Frontend-Entwickler • React & Next.js',
  },
  email: 'khalil.arian@example.com', // حط إيميلك الحقيقي هون
  portfolioUrl: 'https://portfolio-kam.netlify.app/',
  githubUrl: 'https://github.com/codewithkamikaze',
  linkedinUrl: 'https://www.linkedin.com/in/khalil-arian-dev',
  bundleUrl: '/certs/Khalil-Arian-All-Certificates.pdf',
  bundleFileName: 'Khalil-Arian-Complete-Certificates.pdf',
};

export const certificates: Certificate[] = [
  {
    id: 'bac-de',
    category: 'academic',
    date: '2026',
    docLangBadge: 'DE',
    fileUrl: '/certs/baccalaureate-de.pdf',
    fileName: 'Khalil-Arian-Abitur-Uebersetzung-DE.pdf',
    content: {
      en: {
        title: 'High School Baccalaureate (German Translation)',
        issuer: 'Certified Sworn Translator',
        description:
          'Officially certified German translation of the secondary school graduation certificate.',
        tags: ['Academic', 'Certified Translation', 'German'],
      },
      de: {
        title: 'Abiturzeugnis / Hochschulreife (Beglaubigte Übersetzung)',
        issuer: 'Vereidigter Übersetzer',
        description:
          'Amtlich beglaubigte deutsche Übersetzung des Sekundarschulabschlusszeugnisses.',
        tags: ['Schulabschluss', 'Beglaubigt', 'Deutsch'],
      },
    },
  },
  {
    id: 'bac-en',
    category: 'academic',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/baccalaureate-en.pdf',
    fileName: 'Khalil-Arian-Baccalaureate-EN.pdf',
    content: {
      en: {
        title: 'High School Baccalaureate (English Translation)',
        issuer: 'Certified Sworn Translator',
        description:
          'Officially certified English translation of the secondary school graduation certificate.',
        tags: ['Academic', 'Certified Translation', 'English'],
      },
      de: {
        title: 'Sekundarschulabschlusszeugnis (Englische Übersetzung)',
        issuer: 'Vereidigter Übersetzer',
        description:
          'Amtlich beglaubigte englische Übersetzung des Sekundarschulabschlusszeugnisses.',
        tags: ['Schulabschluss', 'Beglaubigt', 'Englisch'],
      },
    },
  },
  {
    id: 'prog-advices',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/programming-advices.pdf',
    fileName: 'Khalil-Arian-ProgrammingAdvices.pdf',
    content: {
      en: {
        title: 'Programming & Problem Solving Foundations',
        issuer: 'ProgrammingAdvices (Dr. Mohammed Abu-Hadhoud)',
        description:
          'Software engineering fundamentals, algorithms, data structures, and structured problem solving.',
        tags: ['Algorithms', 'Problem Solving', 'Clean Code', 'ProgrammingAdvices'],
      },
      de: {
        title: 'Grundlagen der Programmierung & Problemlösung',
        issuer: 'ProgrammingAdvices (Dr. Mohammed Abu-Hadhoud)',
        description:
          'Softwareentwicklungsgrundlagen, Algorithmen, Datenstrukturen und strukturierte Problemlösung.',
        tags: ['Algorithmen', 'Problemlösung', 'Clean Code', 'ProgrammingAdvices'],
      },
    },
  },
  {
    id: 'pa-js',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/javascript.pdf',
    fileName: 'Khalil-Arian-Start-Coding-With-JavaScript.pdf',
    content: {
      en: {
        title: 'Start Coding with JavaScript',
        issuer: 'ProgrammingAdvices',
        description:
          'Foundational programming concepts, logic, variables, control flow, and beginner JavaScript development.',
        tags: ['JavaScript', 'Programming Basics', 'ProgrammingAdvices'],
      },
      de: {
        title: 'Start Coding with JavaScript',
        issuer: 'ProgrammingAdvices',
        description:
          'Grundlagen der Programmierung, Logik, Variablen, Kontrollstrukturen und Einstieg in JavaScript.',
        tags: ['JavaScript', 'Programmiergrundlagen', 'ProgrammingAdvices'],
      },
    },
  },
  {
    id: 'typescript-cert',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/typescript.pdf',
    fileName: 'Khalil-Arian-TypeScript.pdf',
    content: {
      en: {
        title: 'TypeScript',
        issuer: 'ProgrammingAdvices',
        description:
          'Static typing, interfaces, generics, and type-safe application architecture.',
        tags: ['TypeScript', 'Static Typing', 'Interfaces', 'Frontend'],
      },
      de: {
        title: 'TypeScript',
        issuer: 'ProgrammingAdvices',
        description:
          'Statische Typisierung, Interfaces, Generics und typsichere Anwendungsarchitektur.',
        tags: ['TypeScript', 'Statische Typisierung', 'Interfaces', 'Frontend'],
      },
    },
  },
  {
    id: 'pa-html-deep-dive',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/html-deep-dive.pdf',
    fileName: 'Khalil-Arian-HTML-Deep-Dive.pdf',
    content: {
      en: {
        title: 'HTML Deep Dive',
        issuer: 'ProgrammingAdvices',
        description:
          'In-depth coverage of HTML markup, document structure, forms, and web page foundations.',
        tags: ['HTML', 'Markup', 'Web Structure', 'ProgrammingAdvices'],
      },
      de: {
        title: 'HTML Deep Dive',
        issuer: 'ProgrammingAdvices',
        description:
          'Vertiefung in HTML-Markup, Dokumentstruktur, Formulare und Grundlagen von Webseiten.',
        tags: ['HTML', 'Markup', 'Webstruktur', 'ProgrammingAdvices'],
      },
    },
  },
  {
    id: 'pa-css-foundations',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/css-foundations-deep-dive.pdf',
    fileName: 'Khalil-Arian-CSS-Foundations-Deep-Dive.pdf',
    content: {
      en: {
        title: 'CSS Foundations Deep Dive',
        issuer: 'ProgrammingAdvices',
        description:
          'Core styling principles, layouts, selectors, visual design rules, and responsive styling techniques.',
        tags: ['CSS', 'Styling', 'Layouts', 'ProgrammingAdvices'],
      },
      de: {
        title: 'CSS Foundations Deep Dive',
        issuer: 'ProgrammingAdvices',
        description:
          'Zentrale Styling-Prinzipien, Layouts, Selektoren, Gestaltungsgrundlagen und responsive Techniken.',
        tags: ['CSS', 'Styling', 'Layouts', 'ProgrammingAdvices'],
      },
    },
  },
  {
    id: 'tailwindcss-cert',
    category: 'programming',
    date: '2026',
    docLangBadge: 'EN',
    fileUrl: '/certs/tailwindcss.pdf',
    fileName: 'Khalil-Arian-TailwindCSS.pdf',
    content: {
      en: {
        title: 'Tailwind CSS',
        issuer: 'ProgrammingAdvices',
        description:
          'Utility-first styling workflows, responsive component design, and consistent design systems.',
        tags: ['Tailwind CSS', 'Utility-First', 'UI Styling'],
      },
      de: {
        title: 'Tailwind CSS',
        issuer: 'ProgrammingAdvices',
        description:
          'Utility-First-Workflows, responsives Komponentendesign und konsistente Designsysteme.',
        tags: ['Tailwind CSS', 'Utility-First', 'UI-Styling'],
      },
    },
  },
];
