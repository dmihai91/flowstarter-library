import { en, type Translations } from './en';
import { es } from './es';

// Add more languages here as needed
// import { fr } from './fr';

export const translations: Record<string, Translations> = {
  en,
  es,
  // fr,
};

export const defaultLocale = 'en';

export function getTranslations(locale: string = defaultLocale): Translations {
  return translations[locale] || translations[defaultLocale];
}

// Simple template variable replacement
export function replaceVars(text: string, vars: Record<string, string>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] || `{{${key}}}`);
}

export type { Translations };
export { en };
