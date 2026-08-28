import { type Locale, DEFAULT_LOCALE } from './utils';

export type UIStrings = {
    nav: { home: string; projects: string; blog: string; about: string; contact: string };
    subtitle: string;
    hero: { title: string; text: string; cta: string; imageAlt: string };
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
        hero: {
            title: 'Vendí 5,3 millones de huevos antes de saber cuál lote me estaba dando pérdida.',
            text: "Soy **Andrés**, zootecnista. Siete de mis nueve años en avicultura los pasé del otro lado: dueño de la granja, seis lotes de ponedoras en Caldas–Antioquia. Cuando por fin senté los números, el lote G1 perdía 37 pesos por huevo. Nadie me lo dijo. Lo encontré yo, tarde. Me formé en TripleTen. Trabajo en hotelería en Francia y el único negocio cuyos datos he analizado es el mío. Estoy en búsqueda del segundo. [El tablero](https://huevos-sinifana-data-story.streamlit.app/), [el código](https://github.com/AndresTheAnalyst?tab=repositories).",
            cta: 'Hablemos',
            imageAlt: 'Andrés sonriendo con una taza de café en la mano'
        },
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
        hero: {
            title: 'I sold 5.3 million eggs before I knew which flock was losing me money.',
            text: "I'm **Andrés**, an animal scientist. Seven of my nine years in poultry I spent on the other side: owner of the farm, six flocks of layers in Caldas–Antioquia, Colombia. When I finally sat down with the numbers, flock G1 was losing 37 Colombian pesos per egg. Nobody told me. I found it myself, late. I trained at TripleTen. I work in hotels in France, and the only business whose data I've analyzed is my own. I'm looking for the second one. [The dashboard](https://huevos-sinifana-data-story.streamlit.app/), [the code](https://github.com/AndresTheAnalyst?tab=repositories).",
            cta: "Let's talk",
            imageAlt: 'Andrés smiling with a cup of coffee in his hand'
        },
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
        hero: {
            title: "J'ai vendu 5,3 millions d'œufs avant de savoir quel lot me faisait perdre de l'argent.",
            text: "Je suis **Andrés**, zootechnicien. Sept de mes neuf années dans l'aviculture, je les ai passées de l'autre côté : propriétaire de la ferme, six lots de pondeuses à Caldas–Antioquia, en Colombie. Quand je me suis enfin penché sur les chiffres, le lot G1 perdait 37 pesos colombiens par œuf. Personne ne me l'avait dit. Je l'ai découvert moi-même, tard. Je me suis formé chez TripleTen. Je travaille dans l'hôtellerie en France et la seule entreprise dont j'ai analysé les données est la mienne. Je suis à la recherche de la deuxième. [Le tableau de bord](https://huevos-sinifana-data-story.streamlit.app/), [le code](https://github.com/AndresTheAnalyst?tab=repositories).",
            cta: 'Parlons-en',
            imageAlt: 'Andrés souriant, une tasse de café à la main'
        },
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
