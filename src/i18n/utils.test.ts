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
