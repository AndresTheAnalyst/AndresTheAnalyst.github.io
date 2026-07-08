# Diseño — Selector de idioma ES/EN/FR para el blog

**Fecha:** 2026-07-08
**Autor:** Manuela (escritora-blog) + Andriu
**Repo:** `blog-andres` (Astro 5.15 + tema Dante + Tailwind 4)
**Estado:** aprobado por Andriu, listo para plan de implementación.

---

## 1. Objetivo

Que el blog de Andriu (`AndresTheAnalyst.github.io`) esté disponible en **español, inglés y francés**, con un **selector de idioma** en el header. Motivación: llegar a reclutadores anglófonos (transición de carrera a analista de datos) y al público francés (Andriu vive en Francia).

## 2. Decisiones tomadas (brainstorming)

1. **Alcance:** i18n de **todo el contenido** (cada post, página y proyecto en ES/EN/FR), con routing por idioma. No es solo interfaz.
2. **Traductor:** **Manuela, a mano**, en la voz de Andriu (ES→EN→FR). Sin traducción automática (el francés A1 de Andriu no permite validar auto-traducción). Las traducciones se producen pieza por pieza.
3. **Fallback:** si un contenido aún no está traducido al idioma activo, **se muestra en su idioma original con una franja de aviso** (no se oculta, no se redirige). El blog nunca se ve vacío.
4. **Enfoque técnico:** **i18n nativo de Astro 5** + una "llave de traducción" (`translationKey`) que enlaza las versiones. (Opción 1 de 3; descartadas: el `fallback` automático de Astro porque redirige en vez de avisar, y una solución casera por reinventar el routing.)

## 3. Arquitectura

### 3.1 Configuración i18n (`astro.config.mjs`)

```js
i18n: {
  locales: ['es', 'en', 'fr'],
  defaultLocale: 'es',
  routing: { prefixDefaultLocale: false }
}
```

- **ES en la raíz:** `/`, `/blog/<slug>`, `/projects/<slug>`, `/about`.
- **EN/FR con prefijo:** `/en/blog/<slug>`, `/fr/projects/<slug>`, etc.

### 3.2 Estructura de contenido (subcarpetas por idioma)

Las colecciones ya usan `glob` recursivo (`pattern: '**/*.{md,mdx}'`), así que subcarpetas por idioma se cargan sin cambiar el loader:

```
src/content/blog/es/del-galpon-al-dashboard.md      ← original (ES)
src/content/blog/en/del-galpon-al-dashboard.md      ← traducción EN (cuando exista)
src/content/blog/fr/del-galpon-al-dashboard.md      ← traducción FR (cuando exista)
src/content/pages/{es,en,fr}/about.md
src/content/projects/{es,en,fr}/huevos-sinifana.md
```

- El **`id`** de cada entrada queda como `es/del-galpon-al-dashboard` → el **idioma** sale del primer segmento y la **`translationKey`** es el resto (`del-galpon-al-dashboard`).
- Se agrega a los esquemas de `blog`, `pages` y `projects` un campo **opcional** `translationKey: z.string().optional()` para override manual en casos borde; por defecto se deriva del `id`.

### 3.3 Utilitario i18n (`src/i18n/utils.ts`)

Funciones puras y testeables:
- `getLangAndKey(id)` → `{ lang, translationKey }` a partir del `id`.
- `getLocalizedEntry(collection, translationKey, locale)` → la entrada en `locale` si existe, si no la de `defaultLocale` (ES). Devuelve también `isFallback: boolean`.
- `getEntriesForLocale(collection, locale)` → una entrada por `translationKey` (la mejor para ese idioma), para armar los listados sin duplicados.
- `getTranslationUrl(translationKey, collection, targetLocale)` → URL del contenido equivalente en otro idioma (para el selector), o la home localizada si no aplica.

## 4. Motor de traducción y fallback con aviso

- **Listados** (home, `/blog`, `/projects`, tags): usan `getEntriesForLocale` → una tarjeta por `translationKey`, mostrando la versión del idioma activo o el ES como respaldo. No se oculta nada.
- **Página de detalle:** las rutas dinámicas generan las 3 variantes de URL. Si el idioma activo no tiene traducción, la ruta renderiza el contenido ES y pasa `isFallback = true`.
- **Franja de aviso** (`src/components/TranslationNotice.astro`): banner sobrio arriba del contenido cuando `isFallback`. Textos:
  - EN: *"This article isn't available in English yet — you're reading the original Spanish version."*
  - FR: *"Cet article n'est pas encore disponible en français — tu lis la version originale en espagnol."*
  - (En ES nunca aplica, porque ES es el idioma base.)

## 5. Interfaz (selector + textos)

### 5.1 Selector (`src/components/LanguageSelector.astro`)

- Vive en el **`Header`**, al lado del `ThemeToggle`, con el mismo estilo minimalista.
- **Apariencia (decisión por defecto):** etiquetas de texto **`ES · EN · FR`**, con el idioma activo resaltado. Se prefiere texto sobre banderitas (una bandera no representa un idioma de forma inequívoca y es menos accesible). Revisable en implementación.
- Al elegir idioma → navega a `getTranslationUrl(...)`: el mismo contenido en el idioma elegido si existe; si no, la home de ese idioma.
- Accesible: `<a>` reales con `hreflang` y `aria-current` en el activo.

### 5.2 Textos de interfaz (`src/i18n/ui.ts`)

Diccionario `{ es, en, fr }` con TODOS los textos fijos:
- Nav: Inicio/Home/Accueil · Proyectos/Projects/Projets · Blog/Blog/Blog · Sobre mí/About/À propos · Contacto/Contact/Contact.
- `site.title` se mantiene; `site.subtitle` se traduce por idioma.
- Botones y UI: "Leer más", "Volver", paginación ("Anterior/Siguiente"), "Etiquetas", footer, texto del aviso de fallback.
- `Nav.astro`, `Footer.astro`, `Hero.astro`, `Pagination.astro`, títulos de sección y `FormattedDate.astro` (formato de fecha por locale) leen de `ui.ts` según el idioma activo.
- El menú del header/footer se deriva de `ui.ts` (reemplaza los `headerNavLinks`/`footerNavLinks` fijos de `site-config.ts`, que hoy son solo ES).

## 6. SEO

- **`hreflang`** en `BaseHead.astro`: por cada contenido, enlaces `alternate` a sus versiones ES/EN/FR existentes + `x-default` → ES. Le dice a Google que son el mismo contenido en 3 idiomas (evita penalización por duplicado y mejora el alcance a reclutadores).
- `lang` correcto en `<html lang="…">` por página.
- Sitemap: la integración `@astrojs/sitemap` ya instalada recoge las nuevas rutas automáticamente.

## 7. Migración y semilla

1. Mover las **5 piezas actuales** a `es/` (son los originales ES): 2 posts, `about`, `contact`, `huevos-sinifana`.
2. Ajustar rutas/enlaces internos que asuman la estructura vieja.
3. **Manuela traduce las 5 a `en/` y `fr/`** como semilla → el blog lanza 100% trilingüe. (Trabajo editorial posterior al motor, pieza por pieza, en la voz de Andriu.)

## 8. Verificación

- `npm run build` sin errores + `npm run dev` para clic manual.
- Recorrer ES/EN/FR: home, listado de blog, un post, un proyecto, about.
- Probar el **selector** (cambia de idioma conservando el contenido).
- Probar el **fallback**: quitar temporalmente una traducción FR y confirmar que aparece el aviso y el contenido ES.
- Revisar `hreflang` en el HTML generado.
- Deploy: `git push` → GitHub Actions auto-deploy; verificar en vivo.

## 9. Fuera de alcance (YAGNI para v1)

- **Traducción automática** (descartada por decisión).
- **Auto-detección del idioma del navegador** y redirección forzada — v1: el usuario elige con el selector. (Se puede añadir después.)
- **RSS por idioma:** v1 mantiene el RSS en ES; RSS EN/FR es futuro.
- **Traducción de tags/etiquetas** como entidades propias: v1 los deja como están (texto); i18n de la taxonomía es futuro.
- Persistencia del idioma elegido entre visitas (localStorage): opcional, no bloqueante para v1.
