import type { Locale } from './locales'

const dictionaries = {
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  pt: () => import('./dictionaries/pt.json').then((module) => module.default),
  es: () => import('./dictionaries/es.json').then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => {
  // Validate locale and fallback to 'en' if invalid
  if (!dictionaries[locale]) {
    console.warn(`Invalid locale: ${locale}, falling back to 'en'`)
    locale = 'en'
  }
  
  try {
    return await dictionaries[locale]()
  } catch (error) {
    console.error(`Failed to load dictionary for locale: ${locale}`, error)
    // Fallback to English if there's an error
    return await dictionaries.en()
  }
}
