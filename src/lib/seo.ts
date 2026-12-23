import type { Metadata } from 'next';
import { locales, type Locale } from './i18n';
import { localePath, siteUrl } from './locale-path';

const pagePaths = {
  home: '/',
  about: '/about',
  team: '/team',
  demos: '/demos',
  impressum: '/impressum',
  datenschutz: '/datenschutz',
};

type Page = keyof typeof pagePaths;

const copy: Record<Locale, Record<Page, { title: string; description: string }>> = {
  en: {
    home: {
      title: 'MOTOGNA Tech Studio | Software and web development in Austria',
      description: 'We build business software, websites and apps for companies in Austria and beyond. Based in Kapfenberg, Styria.',
    },
    about: {
      title: 'About us | MOTOGNA Tech Studio',
      description: 'Why we started MOTOGNA Tech Studio, and how we build clear software for small and growing businesses.',
    },
    team: {
      title: 'Our team | MOTOGNA Tech Studio',
      description: 'The people behind MOTOGNA Tech Studio: a founder and a network of independent professionals for web, mobile and design.',
    },
    demos: {
      title: 'Website demos | MOTOGNA Tech Studio',
      description: 'Nine sample websites to click through, from a mountain hotel and a music club to an optician and a florist.',
    },
    impressum: {
      title: 'Legal notice | MOTOGNA Tech Studio',
      description: 'Company details and legal notice of MOTOGNA Tech Studio, Kapfenberg, Austria.',
    },
    datenschutz: {
      title: 'Privacy policy | MOTOGNA Tech Studio',
      description: 'How MOTOGNA Tech Studio handles personal data under the GDPR.',
    },
  },
  de: {
    home: {
      title: 'Softwareentwicklung & Webdesign in der Steiermark | MOTOGNA',
      description: 'Individuelle Software, Websites und Apps für Unternehmen in Österreich. MOTOGNA Tech Studio aus Kapfenberg in der Steiermark.',
    },
    about: {
      title: 'Über uns | MOTOGNA Tech Studio, Kapfenberg',
      description: 'Warum es MOTOGNA Tech Studio gibt und wie wir verständliche Software für kleine und wachsende Unternehmen entwickeln.',
    },
    team: {
      title: 'Unser Team | MOTOGNA Tech Studio, Kapfenberg',
      description: 'Die Menschen hinter MOTOGNA Tech Studio: ein Netzwerk selbstständiger Fachleute für Web, Mobile und Design.',
    },
    demos: {
      title: 'Webdesign-Beispiele | MOTOGNA Tech Studio',
      description: 'Neun Beispiel-Websites zum Durchklicken, vom Berghotel und Musikclub bis zum Optiker und zur Floristik.',
    },
    impressum: {
      title: 'Impressum | MOTOGNA Tech Studio',
      description: 'Impressum und Unternehmensangaben von MOTOGNA Tech Studio, Kapfenberg, Österreich.',
    },
    datenschutz: {
      title: 'Datenschutzerklärung | MOTOGNA Tech Studio',
      description: 'So verarbeitet MOTOGNA Tech Studio personenbezogene Daten gemäß DSGVO.',
    },
  },
  es: {
    home: {
      title: 'Desarrollo de software y diseño web en Austria | MOTOGNA',
      description: 'Software a medida, páginas web y aplicaciones para empresas en Austria y fuera de ella. Estamos en Kapfenberg, Estiria.',
    },
    about: {
      title: 'Sobre nosotros | MOTOGNA Tech Studio',
      description: 'Por qué nació MOTOGNA Tech Studio y cómo creamos software claro para negocios pequeños y en crecimiento.',
    },
    team: {
      title: 'Nuestro equipo | MOTOGNA Tech Studio',
      description: 'Las personas detrás de MOTOGNA Tech Studio: una red de profesionales independientes de web, móvil y diseño.',
    },
    demos: {
      title: 'Ejemplos de páginas web | MOTOGNA Tech Studio',
      description: 'Nueve webs de ejemplo para recorrer, desde un hotel de montaña y un club de música hasta una óptica y una floristería.',
    },
    impressum: {
      title: 'Aviso legal | MOTOGNA Tech Studio',
      description: 'Aviso legal y datos de la empresa MOTOGNA Tech Studio, Kapfenberg, Austria.',
    },
    datenschutz: {
      title: 'Política de privacidad | MOTOGNA Tech Studio',
      description: 'Cómo trata MOTOGNA Tech Studio los datos personales según el RGPD.',
    },
  },
  it: {
    home: {
      title: 'Sviluppo software e siti web in Austria | MOTOGNA',
      description: 'Software su misura, siti web e app per aziende in Austria e oltre. Siamo a Kapfenberg, in Stiria.',
    },
    about: {
      title: 'Chi siamo | MOTOGNA Tech Studio',
      description: 'Perché è nato MOTOGNA Tech Studio e come creiamo software chiaro per aziende piccole e in crescita.',
    },
    team: {
      title: 'Il nostro team | MOTOGNA Tech Studio',
      description: 'Le persone dietro MOTOGNA Tech Studio: una rete di professionisti indipendenti per web, mobile e design.',
    },
    demos: {
      title: 'Esempi di siti web | MOTOGNA Tech Studio',
      description: 'Nove siti di esempio da esplorare, da un hotel di montagna e un club musicale a un ottico e un fiorista.',
    },
    impressum: {
      title: 'Note legali | MOTOGNA Tech Studio',
      description: 'Note legali e dati aziendali di MOTOGNA Tech Studio, Kapfenberg, Austria.',
    },
    datenschutz: {
      title: 'Informativa sulla privacy | MOTOGNA Tech Studio',
      description: 'Come MOTOGNA Tech Studio tratta i dati personali secondo il GDPR.',
    },
  },
  ro: {
    home: {
      title: 'Dezvoltare software și site-uri web în Austria | MOTOGNA',
      description: 'Software la comandă, site-uri web și aplicații pentru firme din Austria și nu numai. Suntem în Kapfenberg, Stiria.',
    },
    about: {
      title: 'Despre noi | MOTOGNA Tech Studio',
      description: 'De ce a apărut MOTOGNA Tech Studio și cum construim software clar pentru afaceri mici și în creștere.',
    },
    team: {
      title: 'Echipa noastră | MOTOGNA Tech Studio',
      description: 'Oamenii din spatele MOTOGNA Tech Studio: o rețea de profesioniști independenți pentru web, mobil și design.',
    },
    demos: {
      title: 'Exemple de site-uri web | MOTOGNA Tech Studio',
      description: 'Nouă site-uri demonstrative de explorat, de la un hotel de munte și un club de muzică la o optică și o florărie.',
    },
    impressum: {
      title: 'Informații legale | MOTOGNA Tech Studio',
      description: 'Informații legale și datele firmei MOTOGNA Tech Studio, Kapfenberg, Austria.',
    },
    datenschutz: {
      title: 'Politica de confidențialitate | MOTOGNA Tech Studio',
      description: 'Cum prelucrează MOTOGNA Tech Studio datele personale conform GDPR.',
    },
  },
};

const pageUrl = (locale: Locale, page: Page) => {
  const path = localePath(locale, pagePaths[page]);
  return path === '/' ? siteUrl : siteUrl + path;
};

const languageUrls = (page: Page) => ({
  ...Object.fromEntries(locales.map((locale) => [locale, pageUrl(locale, page)])),
  // For visitors whose language we don't offer
  'x-default': pageUrl('en', page),
});

export function sitemapEntries() {
  return (Object.keys(pagePaths) as Page[]).flatMap((page) =>
    locales.map((locale) => ({
      url: pageUrl(locale, page),
      alternates: { languages: languageUrls(page) },
    })),
  );
}

export function pageMetadata(page: Page) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const locale = (await params).locale as Locale;
    const { title, description } = copy[locale][page];
    const url = pageUrl(locale, page);
    return {
      title,
      description,
      alternates: { canonical: url, languages: languageUrls(page) },
      openGraph: { title, description, url, locale, type: 'website', siteName: 'MOTOGNA Tech Studio' },
    };
  };
}
