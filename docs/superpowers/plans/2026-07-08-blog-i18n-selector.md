# Selector de idioma ES/EN/FR — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que el blog esté en español, inglés y francés con un selector en el header, routing por idioma (ES en la raíz, `/en/` y `/fr/` con prefijo), y fallback con aviso cuando falta una traducción.

**Architecture:** i18n nativo de Astro 5 (`i18n` en `astro.config.mjs`, `prefixDefaultLocale: false`). El contenido vive en subcarpetas por idioma (`blog/es/`, `blog/en/`, `blog/fr/`); una `translationKey` (el slug, derivado del `id`) enlaza las 3 versiones. Un utilitario puro (`src/i18n/utils.ts`, con tests vitest) resuelve idioma/llave/fallback; un diccionario (`src/i18n/ui.ts`) tiene los textos de interfaz. Las rutas ES existentes se ajustan para quitar el prefijo `es/`; unas rutas nuevas bajo `src/pages/[lang]/` generan EN/FR.

**Tech Stack:** Astro 5.15, Tailwind 4, MDX, TypeScript, vitest (nuevo, solo para los utils puros).

## Global Constraints

- **Astro** `^5.15.1` — usar su API i18n nativa (`astro:i18n` no es necesaria; el prefijo se controla en `getStaticPaths`).
- **Locales:** `['es', 'en', 'fr']`. **Default:** `es`. `routing.prefixDefaultLocale: false` (ES sin prefijo).
- **`translationKey`** = el slug del contenido, derivado del `id` quitando el primer segmento de idioma (`es/del-galpon` → `del-galpon`). Compartida entre idiomas.
- **Fallback:** nunca ocultar ni redirigir. Renderizar el contenido ES con un aviso cuando falta la traducción.
- **Traducciones:** las escribe Manuela a mano (ES→EN→FR), en la voz de Andriu. No hay auto-traducción.
- **Fuera de v1:** auto-detección del navegador, RSS EN/FR, i18n de tags (los tags quedan en ES; los enlaces de tag desde cualquier idioma apuntan a `/tags/...`).
- **Commits frecuentes**, uno por tarea. No `git push` hasta el final (deploy).
- Textos del aviso de fallback (exactos):
  - EN: `This article isn't available in English yet — you're reading the original Spanish version.`
  - FR: `Cet article n'est pas encore disponible en français — tu lis la version originale en espagnol.`

---

## File Structure

**Crear:**
- `src/i18n/utils.ts` — helpers puros de i18n (idioma, llave, fallback, URLs).
- `src/i18n/utils.test.ts` — tests vitest de los helpers.
- `src/i18n/ui.ts` — diccionario de textos de interfaz + `useTranslations(locale)`.
- `src/components/LanguageSelector.astro` — selector ES·EN·FR.
- `src/components/TranslationNotice.astro` — franja de aviso de fallback.
- `src/pages/[lang]/index.astro` — home EN/FR.
- `src/pages/[lang]/blog/[...page].astro` — archivo de blog EN/FR.
- `src/pages/[lang]/blog/[id].astro` — post EN/FR (con fallback).
- `src/pages/[lang]/projects/[...page].astro` — proyectos EN/FR.
- `src/pages/[lang]/projects/[id].astro` — proyecto EN/FR (con fallback).
- `src/pages/[lang]/[...id].astro` — páginas (about/contact) EN/FR.
- `vitest.config.ts` — config de vitest.

**Modificar:**
- `package.json` — devDep `vitest` + script `test`.
- `astro.config.mjs` — bloque `i18n`.
- `src/content.config.ts` — `translationKey` opcional en los 3 esquemas.
- `src/pages/blog/[id].astro`, `src/pages/blog/[...page].astro`, `src/pages/index.astro`, `src/pages/[...id].astro`, `src/pages/projects/[id].astro`, `src/pages/projects/[...page].astro`, `src/pages/tags/[id]/[...page].astro`, `src/pages/tags/index.astro` — usar helpers `es`-only + quitar prefijo del id.
- `src/components/Nav.astro`, `Footer.astro`, `Header.astro`, `Hero.astro`, `Pagination.astro`, `PostPreview.astro`, `ProjectPreview.astro`, `FormattedDate.astro`, `BaseHead.astro` — localizar textos/enlaces/fecha; hreflang.
- `src/layouts/BaseLayout.astro` — `<html lang>` desde el locale + pasar locale.

**Mover (migración):** las 5 piezas actuales a `es/`:
- `blog/del-galpon-al-dashboard.md` → `blog/es/…`
- `blog/huevos-sinifana-que-lote-dejo-plata.md` → `blog/es/…`
- `pages/about.md`, `pages/contact.md` → `pages/es/…`
- `projects/huevos-sinifana.md` → `projects/es/…`

---

## PHASE A — Fundación (config + utils + textos)

### Task A1: Configurar i18n en Astro + esquema translationKey

**Files:**
- Modify: `astro.config.mjs`
- Modify: `src/content.config.ts`

**Interfaces:**
- Produces: config i18n con locales `es|en|fr`; campo opcional `translationKey` en las colecciones `blog`, `pages`, `projects`.

- [ ] **Step 1: Añadir el bloque i18n a `astro.config.mjs`**

Reemplazar el objeto `defineConfig({...})` para que quede:

```js
export default defineConfig({
    site: 'https://AndresTheAnalyst.github.io',
    i18n: {
        locales: ['es', 'en', 'fr'],
        defaultLocale: 'es',
        routing: { prefixDefaultLocale: false }
    },
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [mdx(), sitemap()]
});
```

- [ ] **Step 2: Añadir `translationKey` opcional a los 3 esquemas de `src/content.config.ts`**

En `blog`, `pages` y `projects`, agregar dentro de `z.object({...})` la línea:

```ts
        translationKey: z.string().optional(),
```

(en `blog` junto a `tags`; en `pages` junto a `title`; en `projects` junto a `description`).

- [ ] **Step 3: Verificar que el proyecto sigue compilando**

Run: `npm run build`
Expected: build OK (aún sin cambios de contenido; solo config).

- [ ] **Step 4: Commit**

```bash
git add astro.config.mjs src/content.config.ts
git commit -m "feat(i18n): activar i18n de Astro (es/en/fr) + campo translationKey"
```

---

### Task A2: Utilitario i18n puro + tests (vitest)

**Files:**
- Create: `vitest.config.ts`
- Create: `src/i18n/utils.ts`
- Create: `src/i18n/utils.test.ts`
- Modify: `package.json`

**Interfaces:**
- Produces:
  - `LOCALES = ['es','en','fr'] as const`; `type Locale`; `DEFAULT_LOCALE = 'es'`.
  - `getLangAndKey(id: string): { lang: Locale; key: string }` — parte el id `es/slug` en `{lang:'es', key:'slug'}`; si no hay prefijo de idioma conocido, `lang = DEFAULT_LOCALE` y `key = id`.
  - `localizedPath(path: string, locale: Locale): string` — antepone `/en` o `/fr`; para `es` deja el path igual. `path` empieza con `/`.
  - `pickForLocale<T extends {id:string}>(entries: T[], key: string, locale: Locale): { entry: T; isFallback: boolean } | null` — elige la entrada cuyo `{lang,key}` casa con `locale`+`key`; si no existe, la de `DEFAULT_LOCALE`+`key` con `isFallback:true`; si tampoco, `null`.
  - `entriesForLocale<T extends {id:string}>(entries: T[], locale: Locale): { entry: T; isFallback: boolean }[]` — una por `key` (usando `pickForLocale`), preservando el orden de aparición de las llaves.

- [ ] **Step 1: Añadir vitest a `package.json`**

En `devDependencies` agregar `"vitest": "^3.0.0"`, y en `scripts` agregar `"test": "vitest run"`. Luego:

Run: `npm install`
Expected: instala vitest sin errores.

- [ ] **Step 2: Crear `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['src/**/*.test.ts']
    }
});
```

- [ ] **Step 3: Escribir el test que falla (`src/i18n/utils.test.ts`)**

```ts
import { describe, it, expect } from 'vitest';
import { getLangAndKey, localizedPath, pickForLocale, entriesForLocale } from './utils';

describe('getLangAndKey', () => {
    it('parte un id con prefijo de idioma', () => {
        expect(getLangAndKey('es/del-galpon')).toEqual({ lang: 'es', key: 'del-galpon' });
        expect(getLangAndKey('en/del-galpon')).toEqual({ lang: 'en', key: 'del-galpon' });
        expect(getLangAndKey('fr/del-galpon')).toEqual({ lang: 'fr', key: 'del-galpon' });
    });
    it('sin prefijo conocido cae al idioma por defecto', () => {
        expect(getLangAndKey('del-galpon')).toEqual({ lang: 'es', key: 'del-galpon' });
    });
    it('conserva subrutas después del idioma', () => {
        expect(getLangAndKey('en/carpeta/post')).toEqual({ lang: 'en', key: 'carpeta/post' });
    });
});

describe('localizedPath', () => {
    it('no prefija el idioma por defecto', () => {
        expect(localizedPath('/blog/x', 'es')).toBe('/blog/x');
    });
    it('prefija en/fr', () => {
        expect(localizedPath('/blog/x', 'en')).toBe('/en/blog/x');
        expect(localizedPath('/', 'fr')).toBe('/fr/');
    });
});

const E = [
    { id: 'es/a' }, { id: 'en/a' }, { id: 'es/b' }
];

describe('pickForLocale', () => {
    it('elige la versión del idioma pedido', () => {
        const r = pickForLocale(E, 'a', 'en');
        expect(r).toEqual({ entry: { id: 'en/a' }, isFallback: false });
    });
    it('cae al español con isFallback cuando falta', () => {
        const r = pickForLocale(E, 'b', 'fr');
        expect(r).toEqual({ entry: { id: 'es/b' }, isFallback: true });
    });
    it('devuelve null si no existe ni el español', () => {
        expect(pickForLocale(E, 'zzz', 'en')).toBeNull();
    });
});

describe('entriesForLocale', () => {
    it('una entrada por llave, respetando orden', () => {
        const r = entriesForLocale(E, 'en');
        expect(r.map((x) => x.entry.id)).toEqual(['en/a', 'es/b']);
        expect(r.map((x) => x.isFallback)).toEqual([false, true]);
    });
});
```

- [ ] **Step 4: Correr el test para verlo fallar**

Run: `npm test`
Expected: FALLA con "Cannot find module './utils'" (o export no definido).

- [ ] **Step 5: Implementar `src/i18n/utils.ts`**

```ts
export const LOCALES = ['es', 'en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export function isLocale(x: string): x is Locale {
    return (LOCALES as readonly string[]).includes(x);
}

export function getLangAndKey(id: string): { lang: Locale; key: string } {
    const slash = id.indexOf('/');
    if (slash > 0) {
        const maybe = id.slice(0, slash);
        if (isLocale(maybe)) {
            return { lang: maybe, key: id.slice(slash + 1) };
        }
    }
    return { lang: DEFAULT_LOCALE, key: id };
}

export function localizedPath(path: string, locale: Locale): string {
    if (locale === DEFAULT_LOCALE) return path;
    return `/${locale}${path}`;
}

export function pickForLocale<T extends { id: string }>(
    entries: T[],
    key: string,
    locale: Locale
): { entry: T; isFallback: boolean } | null {
    const exact = entries.find((e) => {
        const lk = getLangAndKey(e.id);
        return lk.lang === locale && lk.key === key;
    });
    if (exact) return { entry: exact, isFallback: false };
    const fallback = entries.find((e) => {
        const lk = getLangAndKey(e.id);
        return lk.lang === DEFAULT_LOCALE && lk.key === key;
    });
    if (fallback) return { entry: fallback, isFallback: true };
    return null;
}

export function entriesForLocale<T extends { id: string }>(
    entries: T[],
    locale: Locale
): { entry: T; isFallback: boolean }[] {
    const seen = new Set<string>();
    const out: { entry: T; isFallback: boolean }[] = [];
    for (const e of entries) {
        const { key } = getLangAndKey(e.id);
        if (seen.has(key)) continue;
        seen.add(key);
        const picked = pickForLocale(entries, key, locale);
        if (picked) out.push(picked);
    }
    return out;
}
```

- [ ] **Step 6: Correr los tests hasta verde**

Run: `npm test`
Expected: PASS (todos los describe).

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/i18n/utils.ts src/i18n/utils.test.ts
git commit -m "feat(i18n): utilitario de idioma/llave/fallback + tests vitest"
```

---

### Task A3: Diccionario de textos de interfaz (`ui.ts`)

**Files:**
- Create: `src/i18n/ui.ts`

**Interfaces:**
- Consumes: `Locale`, `DEFAULT_LOCALE` de `./utils`.
- Produces:
  - `ui: Record<Locale, UIStrings>` con las claves usadas por los componentes.
  - `useTranslations(locale: Locale): UIStrings` — devuelve `ui[locale]` (o `ui[DEFAULT_LOCALE]`).
  - `type UIStrings` con: `nav: { home, projects, blog, about, contact }`, `subtitle`, `blogArchiveTitle`, `readNext`, `viewAllPosts`, `viewAllProjects`, `projectsHeading`, `writingHeading`, `share`, `prev`, `next`, `updatedOn`, `noticeEn`, `noticeFr`, `localeName: Record<Locale,string>`, `dateLocale`.

- [ ] **Step 1: Crear `src/i18n/ui.ts`**

```ts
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
```

- [ ] **Step 2: Verificar tipos (build)**

Run: `npm run build`
Expected: OK (el archivo aún no se importa; solo debe tipar bien).

- [ ] **Step 3: Commit**

```bash
git add src/i18n/ui.ts
git commit -m "feat(i18n): diccionario de textos de interfaz es/en/fr"
```

---

### Task A4: Componente `TranslationNotice` (aviso de fallback)

**Files:**
- Create: `src/components/TranslationNotice.astro`

> Se crea aquí (antes de que las rutas EN/FR lo consuman en Phase D).

- [ ] **Step 1: Crear el componente**

```astro
---
import { useTranslations } from '../i18n/ui';
import type { Locale } from '../i18n/utils';
const locale = (Astro.currentLocale ?? 'es') as Locale;
const t = useTranslations(locale);
---
<div class="mb-8 rounded-md border border-dashed border-main px-4 py-3 text-sm" role="note">
    {t.notice}
</div>
```

- [ ] **Step 2: Build + Commit**

Run: `npm run build` → OK.
```bash
git add src/components/TranslationNotice.astro
git commit -m "feat(i18n): franja de aviso de contenido no traducido"
```

### Task A5: Componente `LanguageSelector`

**Files:**
- Create: `src/components/LanguageSelector.astro`

**Interfaces:**
- Consumes: `LOCALES`, `DEFAULT_LOCALE`, `localizedPath`, `isLocale`, `Locale` de `../i18n/utils`; `useTranslations`; `Astro.currentLocale`, `Astro.url`.
- Produce enlaces a la MISMA página en cada idioma, derivando el path base (sin prefijo de idioma) de la URL actual.

> Se crea aquí (antes de que `Nav.astro` lo importe en Phase C). Enlaza a `/en/…` `/fr/…`; esas rutas existirán al terminar Phase D — hasta entonces esos enlaces dan 404 (no se despliega hasta el final).

- [ ] **Step 1: Crear el componente**

```astro
---
import { LOCALES, DEFAULT_LOCALE, localizedPath, isLocale, type Locale } from '../i18n/utils';
import { useTranslations } from '../i18n/ui';

const current = (Astro.currentLocale ?? DEFAULT_LOCALE) as Locale;
const t = useTranslations(current);

let path = Astro.url.pathname;
const seg = path.split('/').filter(Boolean);
if (seg.length && isLocale(seg[0])) {
    path = '/' + seg.slice(1).join('/');
}
if (!path.startsWith('/')) path = '/' + path;
---
<div class="flex items-center gap-1 text-xs font-medium" role="group" aria-label="Language">
    {LOCALES.map((loc) => (
        <a
            href={localizedPath(path, loc)}
            hreflang={loc}
            aria-current={loc === current ? 'true' : undefined}
            class:list={['px-1 hover:underline', { 'underline underline-offset-2': loc === current }]}
        >{t.localeName[loc]}</a>
    ))}
</div>
```

- [ ] **Step 2: Build + Commit**

Run: `npm run build` → OK (el componente compila aunque aún no esté importado).
```bash
git add src/components/LanguageSelector.astro
git commit -m "feat(i18n): componente selector de idioma ES/EN/FR"
```

---

## PHASE B — Migración del contenido ES + rutas ES

### Task B1: Mover las 5 piezas a subcarpetas `es/` y ajustar rutas ES

**Files:**
- Move: 5 archivos de contenido a `es/` (ver File Structure).
- Modify: `src/pages/blog/[id].astro`, `src/pages/blog/[...page].astro`, `src/pages/index.astro`, `src/pages/[...id].astro`, `src/pages/projects/[id].astro`, `src/pages/projects/[...page].astro`, `src/pages/tags/[id]/[...page].astro`, `src/pages/tags/index.astro`.

**Interfaces:**
- Consumes: `getLangAndKey`, `entriesForLocale` de `../../i18n/utils` (ajustar profundidad `../` según carpeta).
- Produces: URLs ES sin cambio (`/blog/<key>`, `/projects/<key>`, `/about`), ahora leyendo de `es/`.

- [ ] **Step 1: Mover los archivos**

```bash
cd src/content
mkdir -p blog/es pages/es projects/es
git mv blog/del-galpon-al-dashboard.md blog/es/del-galpon-al-dashboard.md
git mv blog/huevos-sinifana-que-lote-dejo-plata.md blog/es/huevos-sinifana-que-lote-dejo-plata.md
git mv pages/about.md pages/es/about.md
git mv pages/contact.md pages/es/contact.md
git mv projects/huevos-sinifana.md projects/es/huevos-sinifana.md
cd ../..
```

- [ ] **Step 2: `src/pages/blog/[id].astro` — quitar prefijo `es/` del param y filtrar a ES**

En `getStaticPaths`, reemplazar el cuerpo por:

```ts
import { getLangAndKey } from '../../i18n/utils';
// ...
export async function getStaticPaths() {
    const all = (await getCollection('blog')).sort(sortItemsByDateDesc);
    const posts = all.filter((p) => getLangAndKey(p.id).lang === 'es');
    const postCount = posts.length;
    return posts.map((post, index) => ({
        params: { id: getLangAndKey(post.id).key },
        props: {
            post,
            prevPost: index + 1 !== postCount ? posts[index + 1] : null,
            nextPost: index !== 0 ? posts[index - 1] : null
        }
    }));
}
```

(El resto del archivo queda igual: sigue mostrando el post ES.)

- [ ] **Step 3: `src/pages/blog/[...page].astro` — listar solo ES por llave**

En `getStaticPaths`, reemplazar la obtención de posts:

```ts
import { entriesForLocale } from '../../i18n/utils';
// ...
export async function getStaticPaths({ paginate }: GetStaticPathsOptions) {
    const all = (await getCollection('blog')).sort(sortItemsByDateDesc);
    const posts = entriesForLocale(all, 'es').map((x) => x.entry);
    return paginate(posts, { pageSize: siteConfig.postsPerPage || 4 });
}
```

- [ ] **Step 4: `src/pages/index.astro` — featured solo del ES**

Reemplazar las dos obtenciones por versiones filtradas a ES:

```ts
import { entriesForLocale } from '../i18n/utils';
// ...
const allPosts = (await getCollection('blog')).sort(sortItemsByDateDesc);
const posts = entriesForLocale(allPosts, 'es').map((x) => x.entry);
const featuredPosts = posts.filter(({ data }) => data.isFeatured);

const allProjects = (await getCollection('projects')).sort(sortItemsByDateDesc);
const projects = entriesForLocale(allProjects, 'es').map((x) => x.entry);
const featuredProjects = projects.filter(({ data }) => data.isFeatured);
```

- [ ] **Step 5: `src/pages/[...id].astro` (páginas) — quitar prefijo y filtrar ES**

```ts
import { getLangAndKey } from '../i18n/utils';
// ...
export async function getStaticPaths() {
    const all = await getCollection('pages');
    const pages = all.filter((p) => getLangAndKey(p.id).lang === 'es');
    return pages.map((page) => ({
        params: { id: getLangAndKey(page.id).key },
        props: { page }
    }));
}
```

- [ ] **Step 6: `src/pages/projects/[id].astro` y `projects/[...page].astro` — mismo patrón que blog**

En `projects/[id].astro` `getStaticPaths`: filtrar `lang==='es'` y `params: { id: getLangAndKey(project.id).key }` (importar `getLangAndKey` desde `'../../i18n/utils'`). En `projects/[...page].astro`: `entriesForLocale(all, 'es').map(x=>x.entry)` (importar desde `'../../i18n/utils'`). Copiar exactamente la forma de los Steps 2 y 3 cambiando `blog`→`projects` y el nombre de variable.

- [ ] **Step 7: Rutas de tags — usar solo posts ES**

En `src/pages/tags/[id]/[...page].astro` y `src/pages/tags/index.astro`, tras `getCollection('blog')`, filtrar a ES antes de pasar a `getAllTags`/`getPostsByTag`:

```ts
import { getLangAndKey } from '../../../i18n/utils'; // ajustar ../ según archivo
const posts = (await getCollection('blog')).filter((p) => getLangAndKey(p.id).lang === 'es');
```

(Los tags quedan en ES por diseño — fuera de alcance v1.)

- [ ] **Step 8: Verificar build y URLs ES intactas**

Run: `npm run build`
Expected: build OK. En `dist/` deben existir `blog/del-galpon-al-dashboard/index.html`, `projects/huevos-sinifana/index.html`, `about/index.html` (SIN `es/` en la ruta).

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "refactor(i18n): mover contenido a es/ y ajustar rutas ES (sin cambiar URLs)"
```

---

## PHASE C — Componentes localizados

> **Patrón común:** cada componente recibe el `locale` activo. Se obtiene una sola vez desde la URL con el helper de Astro. En `.astro`, usar:
> ```ts
> const locale = (Astro.currentLocale ?? 'es') as import('../i18n/utils').Locale;
> const t = useTranslations(locale);
> ```
> `Astro.currentLocale` lo provee el i18n de Astro según el prefijo de la URL. Cada tarea abajo aplica este patrón.

### Task C1: FormattedDate localizada

**Files:**
- Modify: `src/components/FormattedDate.astro`

- [ ] **Step 1: Aceptar locale y formatear según idioma**

```astro
---
import { useTranslations } from '../i18n/ui';
import type { Locale } from '../i18n/utils';
type Props = { date: Date };
const { date } = Astro.props;
const locale = (Astro.currentLocale ?? 'es') as Locale;
const t = useTranslations(locale);
---
<time datetime={date.toISOString()}>
    {date.toLocaleDateString(t.dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })}
</time>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: OK.

- [ ] **Step 3: Commit**

```bash
git add src/components/FormattedDate.astro
git commit -m "feat(i18n): fecha localizada por idioma activo"
```

### Task C2: Nav + Header + Footer + Hero + Pagination + Previews localizados

**Files:**
- Modify: `src/components/Nav.astro`, `Header.astro`, `Footer.astro`, `Hero.astro`, `Pagination.astro`, `PostPreview.astro`, `ProjectPreview.astro`

**Interfaces:**
- Consumes: `useTranslations`, `localizedPath`, `Astro.currentLocale`.

- [ ] **Step 1: `Nav.astro` — construir los enlaces desde `ui.ts` + locale**

Reemplazar el frontmatter y el `navLinks.map`:

```astro
---
import NavLink from './NavLink.astro';
import ThemeToggle from './ThemeToggle.astro';
import LanguageSelector from './LanguageSelector.astro';
import { useTranslations } from '../i18n/ui';
import { localizedPath, type Locale } from '../i18n/utils';

const locale = (Astro.currentLocale ?? 'es') as Locale;
const t = useTranslations(locale);
const navLinks = [
    { text: t.nav.home, href: localizedPath('/', locale) },
    { text: t.nav.projects, href: localizedPath('/projects', locale) },
    { text: t.nav.blog, href: localizedPath('/blog', locale) },
    { text: 'GitHub', href: 'https://github.com/AndresTheAnalyst' }
];
---
```

Y en el bloque de la derecha, poner el selector junto al toggle:

```astro
    <div class="absolute right-0 top-4 z-10 md:top-8 flex items-center gap-3">
        <LanguageSelector />
        <ThemeToggle />
    </div>
```

(El resto del markup y el `<script>` del menú quedan igual.)

- [ ] **Step 2: `Header.astro` — subtítulo localizado**

```astro
---
import siteConfig from '../data/site-config';
import { useTranslations } from '../i18n/ui';
import type { Locale } from '../i18n/utils';
const locale = (Astro.currentLocale ?? 'es') as Locale;
const t = useTranslations(locale);
---
```
Y reemplazar `{siteConfig.subtitle && <p ...>{siteConfig.subtitle}</p>}` por `<p class="text-sm leading-tight mt-1">{t.subtitle}</p>`. El enlace del título usa `href={localizedPath('/', locale)}` (importar `localizedPath`).

- [ ] **Step 3: `Footer.astro` — enlaces localizados**

Leer el archivo actual; reemplazar los textos/hrefs de "Sobre mí"/"Contacto" por `t.nav.about`/`t.nav.contact` con `href={localizedPath('/about', locale)}` y `localizedPath('/contact', locale)`. Añadir el frontmatter del patrón común (locale + t).

- [ ] **Step 4: `Hero.astro` — usar `t.subtitle`/textos donde haya strings fijas**

Leer el archivo; sustituir textos de UI fijos por claves de `t`. El cuerpo largo del hero (bio) puede quedar desde `site-config` para ES en v1; si el Hero solo aparece en la home, para EN/FR mostrar `t.subtitle` como texto. (Mantener simple: no inventar bio EN/FR aquí; eso es contenido de Manuela.)

- [ ] **Step 5: `Pagination.astro` — textos prev/next + URLs con prefijo**

Leer el archivo; reemplazar textos "Newer/Older" (o los que tenga) por `t.prev`/`t.next`; asegurar que las URLs de página respeten el locale (si construye rutas, envolver con `localizedPath`). Añadir patrón común.

- [ ] **Step 6: `PostPreview.astro` y `ProjectPreview.astro` — enlaces con locale**

Leer ambos; el enlace al detalle debe ser `localizedPath(\`/blog/${key}\`, locale)` donde `key = getLangAndKey(post.id).key` (importar `getLangAndKey`, `localizedPath`). Igual para projects. Cualquier texto "Read more" → `t`.

- [ ] **Step 7: Build**

Run: `npm run build`
Expected: OK (aún sin las rutas [lang], el selector puede apuntar a `/en` que dará 404 hasta Phase D — aceptable en este commit intermedio; NO desplegar aún).

- [ ] **Step 8: Commit**

```bash
git add src/components
git commit -m "feat(i18n): navegación, header, footer, paginación y previews localizados"
```

---

## PHASE D — Rutas EN/FR + fallback

> `TranslationNotice` y `LanguageSelector` ya fueron creados en Tasks A4/A5.

### Task D1: Rutas `[lang]/` para EN y FR (home, blog, projects, pages) con fallback

**Files:**
- Create: `src/pages/[lang]/index.astro`, `src/pages/[lang]/blog/[...page].astro`, `src/pages/[lang]/blog/[id].astro`, `src/pages/[lang]/projects/[...page].astro`, `src/pages/[lang]/projects/[id].astro`, `src/pages/[lang]/[...id].astro`

**Interfaces:**
- Consumes: `entriesForLocale`, `pickForLocale`, `getLangAndKey`, `localizedPath` de `../../i18n/utils` (ajustar `../`); `TranslationNotice`.
- El segmento `[lang]` SOLO genera `en` y `fr` (nunca `es`), controlado en `getStaticPaths`.

- [ ] **Step 1: `src/pages/[lang]/blog/[id].astro` (post EN/FR con fallback)**

```astro
---
import { type CollectionEntry, getCollection, render } from 'astro:content';
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Button from '../../../components/Button.astro';
import FormattedDate from '../../../components/FormattedDate.astro';
import PostPreview from '../../../components/PostPreview.astro';
import Subscribe from '../../../components/Subscribe.astro';
import TranslationNotice from '../../../components/TranslationNotice.astro';
import { sortItemsByDateDesc } from '../../../utils/data-utils';
import { slugify } from '../../../utils/common-utils';
import { entriesForLocale, pickForLocale, getLangAndKey, localizedPath, type Locale } from '../../../i18n/utils';

export async function getStaticPaths() {
    const all = (await getCollection('blog')).sort(sortItemsByDateDesc);
    const paths = [];
    for (const lang of ['en', 'fr'] as Locale[]) {
        const list = entriesForLocale(all, lang); // una por llave, ES si falta
        list.forEach(({ entry, isFallback }, index) => {
            paths.push({
                params: { lang, id: getLangAndKey(entry.id).key },
                props: {
                    post: entry,
                    isFallback,
                    prevPost: index + 1 !== list.length ? list[index + 1].entry : null,
                    nextPost: index !== 0 ? list[index - 1].entry : null
                }
            });
        });
    }
    return paths;
}

type Props = { post: CollectionEntry<'blog'>; isFallback: boolean; prevPost: CollectionEntry<'blog'> | null; nextPost: CollectionEntry<'blog'> | null };
const { href } = Astro.url;
const { post, isFallback, prevPost, nextPost } = Astro.props;
const { title, publishDate, updatedDate, excerpt, tags = [], seo } = post.data;
const { Content } = await render(post);
---
<BaseLayout title={seo?.title ?? title} description={seo?.description ?? excerpt} image={seo?.image} pageType="article" showHeader={false}>
    <article class="mb-16 sm:mb-24">
        {isFallback && <TranslationNotice />}
        <header class="mb-8">
            <h1 class="text-3xl leading-tight font-serif font-medium sm:text-5xl sm:leading-tight">{title}</h1>
            <div class="mt-4 text-sm"><FormattedDate date={publishDate} /></div>
        </header>
        <div class="max-w-none prose sm:prose-lg"><Content /></div>
        <div class="mt-8 flex flex-wrap items-center gap-6 text-sm justify-between sm:mt-12 sm:text-base">
            {tags.length > 0 && (
                <div class="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    {tags.map((tag) => (<a class="text-main hover:underline" href={`/tags/${slugify(tag)}`}>#{tag}</a>))}
                </div>
            )}
            <Button class="copy-url-button" aria-label="Copy link" data-url={href}>Share</Button>
        </div>
    </article>
    {(prevPost || nextPost) && (
        <div class="my-16 sm:my-24">
            {nextPost && <PostPreview post={nextPost} class="mb-10 sm:mb-12" headingLevel="h3" />}
            {prevPost && <PostPreview post={prevPost} class="mb-10 sm:mb-12" headingLevel="h3" />}
        </div>
    )}
    <Subscribe class="my-16 sm:my-24" />
</BaseLayout>
```

- [ ] **Step 2: `src/pages/[lang]/blog/[...page].astro` (archivo EN/FR)**

```astro
---
import type { Page } from 'astro';
import { type CollectionEntry, getCollection } from 'astro:content';
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Pagination from '../../../components/Pagination.astro';
import PostPreview from '../../../components/PostPreview.astro';
import Subscribe from '../../../components/Subscribe.astro';
import siteConfig from '../../../data/site-config';
import { sortItemsByDateDesc } from '../../../utils/data-utils';
import { entriesForLocale, type Locale } from '../../../i18n/utils';
import { useTranslations } from '../../../i18n/ui';

export async function getStaticPaths({ paginate }: { paginate: any }) {
    const all = (await getCollection('blog')).sort(sortItemsByDateDesc);
    const result: any[] = [];
    for (const lang of ['en', 'fr'] as Locale[]) {
        const posts = entriesForLocale(all, lang).map((x) => x.entry);
        result.push(...paginate(posts, { params: { lang }, pageSize: siteConfig.postsPerPage || 4 }));
    }
    return result;
}

type Props = { page: Page<CollectionEntry<'blog'>> };
const { page } = Astro.props;
const locale = (Astro.currentLocale ?? 'es') as Locale;
const t = useTranslations(locale);
---
<BaseLayout title={t.blogArchiveTitle} description={siteConfig.description} image={{ src: '/port.jpg', alt: 'Andrés Estrada' }} showHeader={false}>
    <h1 class="mb-12 text-2xl leading-tight font-serif italic sm:mb-16 sm:text-4xl">{t.blogArchiveTitle}</h1>
    {page.data.map((post) => <PostPreview post={post} class="mb-10 sm:mb-12" />)}
    <Pagination page={page} class="my-16 sm:my-24" />
    <Subscribe class="my-16 sm:my-24" />
</BaseLayout>
```

- [ ] **Step 3: `src/pages/[lang]/index.astro` (home EN/FR)**

Copiar `src/pages/index.astro` a `src/pages/[lang]/index.astro`, ajustar los `../` a `../../`, y en `getStaticPaths` (nuevo) emitir `en` y `fr`:

```ts
export async function getStaticPaths() {
    return [{ params: { lang: 'en' } }, { params: { lang: 'fr' } }];
}
```
Y filtrar featured con `entriesForLocale(all, Astro.currentLocale as Locale)`.

- [ ] **Step 4: `src/pages/[lang]/projects/[id].astro` y `[...page].astro`**

Copiar exactamente el patrón de los Steps 1 y 2 cambiando `blog`→`projects` y `PostPreview`→`ProjectPreview` (proyectos no tienen prev/next; omitir ese bloque, igual que la ruta ES de projects).

- [ ] **Step 5: `src/pages/[lang]/[...id].astro` (about/contact EN/FR con fallback)**

```astro
---
import { type CollectionEntry, getCollection, render } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';
import TranslationNotice from '../../components/TranslationNotice.astro';
import { entriesForLocale, getLangAndKey, type Locale } from '../../i18n/utils';

export async function getStaticPaths() {
    const all = await getCollection('pages');
    const paths = [];
    for (const lang of ['en', 'fr'] as Locale[]) {
        for (const { entry, isFallback } of entriesForLocale(all, lang)) {
            paths.push({ params: { lang, id: getLangAndKey(entry.id).key }, props: { page: entry, isFallback } });
        }
    }
    return paths;
}
type Props = { page: CollectionEntry<'pages'>; isFallback: boolean };
const { page, isFallback } = Astro.props;
const { title, seo } = page.data;
const { Content } = await render(page);
---
<BaseLayout title={seo?.title ?? title} description={seo?.description} image={seo?.image} showHeader={false}>
    <article class="mb-16 sm:mb-24">
        {isFallback && <TranslationNotice />}
        <header class="mb-8"><h1 class="text-3xl leading-tight font-serif font-medium sm:text-5xl sm:leading-tight">{title}</h1></header>
        <div class="max-w-none prose sm:prose-lg"><Content /></div>
    </article>
</BaseLayout>
```

- [ ] **Step 6: Build + verificar rutas EN/FR**

Run: `npm run build`
Expected: OK. En `dist/` existen `en/blog/<slug>/index.html`, `fr/projects/<slug>/index.html`, `en/about/index.html`, y `en/index.html`, `fr/index.html`. (Con fallback: aunque no exista traducción, la ruta EN/FR existe con el contenido ES.)

- [ ] **Step 7: Commit**

```bash
git add src/pages/[lang]
git commit -m "feat(i18n): rutas EN/FR (home, blog, projects, pages) con fallback"
```

### Task D2: Verificar el selector de idioma end-to-end

**Files:** ninguno (verificación; el `LanguageSelector` se creó en A5 y ahora las rutas EN/FR existen).

- [ ] **Step 1: Build + preview**

Run: `npm run build && npm run preview`
Manual: abrir `/`, ver `ES · EN · FR` en el header; clic en EN → `/en/`; en un post ES sin traducir, la versión EN muestra el aviso y conserva el post; el idioma activo aparece resaltado. El selector reconstruye el path por URL (no por translationKey), así que nunca rompe: la ruta destino siempre existe (fallback).

- [ ] **Step 2: Sin commit (solo verificación). Si algo falla, corregir `LanguageSelector.astro` o las rutas y recommittear en la tarea correspondiente.**

---

## PHASE E — SEO (hreflang) + `<html lang>`

### Task E1: `<html lang>` correcto + hreflang alternates

**Files:**
- Modify: `src/layouts/BaseLayout.astro`, `src/components/BaseHead.astro`

- [ ] **Step 1: `BaseLayout.astro` — lang dinámico**

Reemplazar `<html lang="en" ...>` por:

```astro
---
import { ClientRouter } from 'astro:transitions';
import BaseHead, { type Props as HeadProps } from '../components/BaseHead.astro';
import Footer from '../components/Footer.astro';
import Header from '../components/Header.astro';
import Nav from '../components/Nav.astro';
import { DEFAULT_LOCALE, type Locale } from '../i18n/utils';
export type Props = HeadProps & { showHeader?: boolean };
const { showHeader = true, ...head } = Astro.props;
const locale = (Astro.currentLocale ?? DEFAULT_LOCALE) as Locale;
---
<!doctype html>
<html lang={locale} class="antialiased break-words">
```
(el resto igual.)

- [ ] **Step 2: `BaseHead.astro` — hreflang alternates**

Añadir en el frontmatter, y renderizar `<link rel="alternate" hreflang>` por idioma. Como la URL equivalente por locale se deriva del path (igual que el selector), calcularlo aquí:

```astro
import { LOCALES, localizedPath, isLocale } from '../i18n/utils';
// ...dentro del frontmatter, tras canonicalURL:
let basePath = new URL(Astro.request.url, Astro.site).pathname;
const _seg = basePath.split('/').filter(Boolean);
if (_seg.length && isLocale(_seg[0])) basePath = '/' + _seg.slice(1).join('/');
if (!basePath.startsWith('/')) basePath = '/' + basePath;
const alternates = LOCALES.map((loc) => ({ loc, href: new URL(localizedPath(basePath, loc), Astro.site).toString() }));
```

Y en el `<head>` (después de `<link rel="canonical">`):

```astro
{alternates.map((a) => <link rel="alternate" hreflang={a.loc} href={a.href} />)}
<link rel="alternate" hreflang="x-default" href={new URL(basePath, Astro.site).toString()} />
```

- [ ] **Step 3: Build + verificar hreflang en el HTML**

Run: `npm run build`
Expected: en `dist/blog/<slug>/index.html` hay 3 `<link rel="alternate" hreflang="es|en|fr">` + `x-default`.

- [ ] **Step 4: Commit**

```bash
git add src/layouts/BaseLayout.astro src/components/BaseHead.astro
git commit -m "feat(i18n): html lang dinámico + hreflang alternates (SEO)"
```

---

## PHASE F — Semilla de traducciones (Manuela) + cierre

### Task F1: Traducir las 5 piezas a EN y FR (contenido, voz de Andriu)

**Files:**
- Create: `blog/en/*.md`, `blog/fr/*.md` (×2 posts), `pages/en/about.md`, `pages/fr/about.md`, `pages/en/contact.md`, `pages/fr/contact.md`, `projects/en/huevos-sinifana.md`, `projects/fr/huevos-sinifana.md`.

**Interfaces:**
- Cada archivo replica el frontmatter del ES (mismo slug/nombre de archivo = misma `translationKey`), con `title`/`excerpt`/`seo` traducidos y el cuerpo traducido en la voz de Andriu. `publishDate` y `tags` se mantienen idénticos al ES.

- [ ] **Step 1: Traducir cada pieza (una por una, revisando la voz)**

Para cada uno de los 5 slugs: crear `en/<slug>.md` y `fr/<slug>.md` con el mismo nombre de archivo, traduciendo título, excerpt, seo y cuerpo. **El FR lo revisa Manuela con cuidado** (Andriu A1 no valida). No traducir los tags (quedan en ES por diseño).

- [ ] **Step 2: Build + verificación integral**

Run: `npm run build`
Manual (`npm run preview`):
- Home ES/EN/FR con el hero y proyectos.
- `/blog`, `/en/blog`, `/fr/blog` listan los posts.
- Un post en los 3 idiomas; el selector conserva el post.
- Un contenido dejado sin traducir (p.ej. borrar temporalmente un `fr/`) muestra el **aviso** y el contenido ES; restaurarlo.
- `hreflang` presente.

- [ ] **Step 3: Commit**

```bash
git add src/content
git commit -m "content(i18n): traducciones semilla EN/FR de las 5 piezas iniciales"
```

### Task F2: Deploy

- [ ] **Step 1: Correr tests + build finales**

Run: `npm test && npm run build`
Expected: PASS + build OK.

- [ ] **Step 2: Push (dispara GitHub Actions auto-deploy)**

```bash
git push origin main
```

- [ ] **Step 3: Verificar en vivo**

Abrir `https://andrestheanalyst.github.io/`, probar el selector, un post en EN y FR, y un contenido con fallback. Confirmar que el sitio ES quedó idéntico a antes (URLs sin `/es/`).

---

## Self-Review (cobertura del spec)

- Spec §3.1 config i18n → Task A1 ✅
- §3.2 subcarpetas por idioma → Task B1 ✅
- §3.3 utils → Task A2 (con tests) ✅
- §4 fallback con aviso → Tasks D1 (notice) + D2 (isFallback) ✅
- §5.1 selector → Task D3 ✅
- §5.2 ui.ts + componentes → Tasks A3 + C1/C2 ✅
- §6 hreflang + html lang → Task E1 ✅
- §7 migración + semilla → Tasks B1 + F1 ✅
- §8 verificación + deploy → Tasks D/F ✅
- §9 fuera de alcance (auto-detect, RSS EN/FR, i18n tags) → respetado (tags ES en B1 Step 7; RSS sin tocar) ✅
