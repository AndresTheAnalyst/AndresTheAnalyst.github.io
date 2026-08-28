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
        title: 'Vendí 5,3 millones de huevos antes de saber cuál lote me estaba dando pérdida.',
        text: "Soy **Andrés**, zootecnista. Siete de mis nueve años en avicultura los pasé del otro lado: dueño de la granja, seis lotes de ponedoras en Caldas–Antioquia. Cuando por fin senté los números, el lote G1 perdía 37 pesos por huevo. Nadie me lo dijo. Lo encontré yo, tarde. Me formé en TripleTen. Trabajo en hotelería en Francia y el único negocio cuyos datos he analizado es el mío. Estoy en búsqueda del segundo. [El tablero](https://huevos-sinifana-data-story.streamlit.app/), [el código](https://github.com/AndresTheAnalyst?tab=repositories).",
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
