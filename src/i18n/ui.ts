import { type Locale, DEFAULT_LOCALE } from './utils';

export type UIStrings = {
    nav: { home: string; projects: string; blog: string; about: string; contact: string };
    subtitle: string;
    blogArchiveTitle: string;
    readNext: string;
    viewAllPosts: string;
    viewAllProjects: string;
    projectsHeading: string;
    writingHeading: string;
    share: string;
    prev: string;
    next: string;
    updatedOn: string;
    notice: string; // aviso de fallback en el idioma activo
    localeName: Record<Locale, string>;
    dateLocale: string; // p.ej. 'es-ES' para toLocaleDateString
};

export const ui: Record<Locale, UIStrings> = {
    es: {
        nav: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', about: 'Sobre mí', contact: 'Contacto' },
        subtitle: 'Soy Andrés: zootecnista convertido en analista de datos, curioso por cómo los datos pueden hacer la vida, el trabajo y el mundo un poco más inteligentes y sostenibles.',
        blogArchiveTitle: 'Blog',
        readNext: 'Leer después',
        viewAllPosts: 'Ver todos los posts',
        viewAllProjects: 'Ver todos los proyectos',
        projectsHeading: 'Proyectos',
        writingHeading: 'Escritos',
        share: 'Compartir',
        prev: 'Anterior',
        next: 'Siguiente',
        updatedOn: 'Actualizado el',
        notice: '', // ES nunca es fallback
        localeName: { es: 'ES', en: 'EN', fr: 'FR' },
        dateLocale: 'es-ES'
    },
    en: {
        nav: { home: 'Home', projects: 'Projects', blog: 'Blog', about: 'About', contact: 'Contact' },
        subtitle: "I'm Andrés: an animal scientist turned data analyst, curious about how data can make life, work and the world a bit smarter and more sustainable.",
        blogArchiveTitle: 'Blog',
        readNext: 'Read next',
        viewAllPosts: 'View all posts',
        viewAllProjects: 'View all projects',
        projectsHeading: 'Projects',
        writingHeading: 'Writing',
        share: 'Share',
        prev: 'Previous',
        next: 'Next',
        updatedOn: 'Updated on',
        notice: "This article isn't available in English yet — you're reading the original Spanish version.",
        localeName: { es: 'ES', en: 'EN', fr: 'FR' },
        dateLocale: 'en-US'
    },
    fr: {
        nav: { home: 'Accueil', projects: 'Projets', blog: 'Blog', about: 'À propos', contact: 'Contact' },
        subtitle: "Je suis Andrés : zootechnicien devenu analyste de données, curieux de voir comment les données peuvent rendre la vie, le travail et le monde un peu plus intelligents et durables.",
        blogArchiveTitle: 'Blog',
        readNext: 'À lire ensuite',
        viewAllPosts: 'Voir tous les articles',
        viewAllProjects: 'Voir tous les projets',
        projectsHeading: 'Projets',
        writingHeading: 'Articles',
        share: 'Partager',
        prev: 'Précédent',
        next: 'Suivant',
        updatedOn: 'Mis à jour le',
        notice: "Cet article n'est pas encore disponible en français — tu lis la version originale en espagnol.",
        localeName: { es: 'ES', en: 'EN', fr: 'FR' },
        dateLocale: 'fr-FR'
    }
};

export function useTranslations(locale: Locale): UIStrings {
    return ui[locale] ?? ui[DEFAULT_LOCALE];
}
