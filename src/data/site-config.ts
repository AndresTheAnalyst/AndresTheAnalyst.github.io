export type Image = {
    src: string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: Image;
    actions?: Link[];
};

export type Subscribe = {
    title?: string;
    text?: string;
    formUrl: string;
};

export type SiteConfig = {
    website: string;
    logo?: Image;
    title: string;
    subtitle?: string;
    description: string;
    image?: Image;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    subscribe?: Subscribe;
    postsPerPage?: number;
    projectsPerPage?: number;
};

const siteConfig: SiteConfig = {
    website: 'https://andrestheanalyst.github.io',
    title: 'AndresTheAnalyst',
    subtitle: 'Soy Andrés: zootecnista convertido en analista de datos, curioso por cómo los datos pueden hacer la vida, el trabajo y el mundo un poco más inteligentes y sostenibles.',
    description: 'Blog personal de Andrés Estrada, zootecnista colombiano convertido en analista de datos. Escribo sobre datos, avicultura y mi cambio de carrera desde Francia.',
    image: {
        src: '/port.jpg',
        alt: 'Andrés Estrada, analista de datos, sonriendo con una taza de café'
    },
    headerNavLinks: [
        {
            text: 'Inicio',
            href: '/'
        },
        {
            text: 'Proyectos',
            href: '/projects'
        },
        {
            text: 'Blog',
            href: '/blog'
        },
        {
            text: 'GitHub',
            href: 'https://github.com/AndresTheAnalyst'
        }
    ],
    footerNavLinks: [
        {
            text: 'Sobre mí',
            href: '/about'
        },
        {
            text: 'Contacto',
            href: '/contact'
        }
    ],
    socialLinks: [

        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/andres-felipe-estrada/'
        }
    ],
    hero: {
        title: '¡Hola! Bienvenido a mi espacio, donde comparto lo que aprendo y lo que construyo.',
        text: "Soy **Andrés**, analista de datos y zootecnista especializado en avicultura y nutrición. Pasé más de 9 años trabajando en el campo y hoy aplico todo ese conocimiento para analizar datos de empresas del sector agropecuario. Mi enfoque combina curiosidad, experiencia práctica y hallazgos accionables, para ayudar a tomar decisiones más inteligentes basadas en datos. Me apasionan el análisis bien hecho, los patrones con significado y usar los datos para resolver problemas reales. Puedes ver algunos de mis proyectos en <a href='https://github.com/AndresTheAnalyst?tab=repositories'>GitHub</a>.",
        image: {
            src: '/port.jpg',
            alt: 'Andrés sonriendo con una taza de café en la mano'
        },
        actions: [
            {
                text: 'Hablemos',
                href: '/contact'
            }
        ]
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
