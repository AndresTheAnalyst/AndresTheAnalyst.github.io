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
            title: '¡Hola! Bienvenido a mi espacio, donde comparto lo que aprendo y lo que construyo.',
            text: "Soy **Andrés**, analista de datos y zootecnista especializado en avicultura y nutrición. Pasé más de 9 años trabajando en el campo y hoy aplico todo ese conocimiento para analizar datos de empresas del sector agropecuario. Mi enfoque combina curiosidad, experiencia práctica y hallazgos accionables, para ayudar a tomar decisiones más inteligentes basadas en datos. Me apasionan el análisis bien hecho, los patrones con significado y usar los datos para resolver problemas reales. Puedes ver algunos de mis proyectos en <a href='https://github.com/AndresTheAnalyst?tab=repositories'>GitHub</a>.",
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
            title: 'Hi! Welcome to my space, where I share what I learn and what I build.',
            text: "I'm **Andrés**, a data analyst and animal scientist specialized in poultry and nutrition. I spent more than 9 years working in the field, and today I apply all that knowledge to analyze data for companies in the agricultural sector. My approach combines curiosity, hands-on experience and actionable findings, to help make smarter, data-driven decisions. I'm passionate about analysis done well, patterns with meaning, and using data to solve real problems. You can check out some of my projects on <a href='https://github.com/AndresTheAnalyst?tab=repositories'>GitHub</a>.",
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
            title: "Bonjour ! Bienvenue dans mon espace, où je partage ce que j'apprends et ce que je construis.",
            text: "Je suis **Andrés**, analyste de données et zootechnicien spécialisé en aviculture et en nutrition. J'ai passé plus de 9 ans à travailler sur le terrain et j'applique aujourd'hui tout ce savoir à l'analyse de données pour des entreprises du secteur agricole. Mon approche allie curiosité, expérience pratique et résultats exploitables, pour aider à prendre des décisions plus intelligentes fondées sur les données. Je suis passionné par l'analyse bien faite, les tendances qui ont du sens et l'utilisation des données pour résoudre de vrais problèmes. Vous pouvez découvrir certains de mes projets sur <a href='https://github.com/AndresTheAnalyst?tab=repositories'>GitHub</a>.",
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
