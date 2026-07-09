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
