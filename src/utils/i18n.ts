import en from '../i18n/en.json';
import zh from '../i18n/zh.json';

export type Lang = 'en' | 'zh';
export type I18nDict = typeof en;

const translations: Record<Lang, I18nDict> = { en, zh };

export function useTranslations(lang: Lang) {
  const dict = translations[lang] || translations.en;

  function t(key: string): string {
    const keys = key.split('.');
    let result: unknown = dict;
    for (const k of keys) {
      if (result && typeof result === 'object' && k in (result as Record<string, unknown>)) {
        result = (result as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return String(result ?? key);
  }

  function getFAQ(lang: Lang): Array<{ q: string; a: string }> {
    return (translations[lang]?.faq ?? translations.en.faq) as Array<{ q: string; a: string }>;
  }

  return { t, lang, getFAQ, isEn: lang === 'en', isZh: lang === 'zh' };
}

export function getLangFromUrl(url: URL): Lang {
  const path = url.pathname.split('/')[1];
  if (path === 'zh') return 'zh';
  return 'en';
}

export function getAlternateUrls(url: URL): { en: string; zh: string } {
  const base = url.origin;
  const path = url.pathname.replace(/^\/?(en|zh)\/?/, '');
  return {
    en: `${base}/en/${path}`,
    zh: `${base}/zh/${path}`,
  };
}
