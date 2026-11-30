/**
 * i18n configuration for the Indian Context Website Framework
 *
 * Supported locales: English, Hindi, Tamil, Telugu, Bengali, Gujarati,
 * Kannada, Malayalam, Punjabi, and Odia. All locales are left-to-right.
 */

/**
 * All supported locale codes.
 */
export const supportedLocales = [
  'en',
  'hi',
  'ta',
  'te',
  'bn',
  'gu',
  'kn',
  'ml',
  'pa',
  'or',
] as const;

export type SupportedLocale = (typeof supportedLocales)[number];

/**
 * The default locale used when no preference is detected.
 */
export const defaultLocale: SupportedLocale = 'en';

/**
 * Metadata describing each supported locale.
 */
export interface LocaleMetadata {
  /** English name of the language (e.g., 'Hindi') */
  name: string;
  /** Native name of the language (e.g., 'हिन्दी') */
  nativeName: string;
  /** Text direction for the locale */
  direction: 'ltr' | 'rtl';
  /** Font subset required to render the locale */
  fontSubset: string;
  /** BCP 47 tag used for date formatting */
  dateLocale: string;
  /** BCP 47 tag used for currency formatting */
  currencyLocale: string;
}

/**
 * Record mapping each supported locale to its metadata.
 */
export const localeMetadata: Record<SupportedLocale, LocaleMetadata> = {
  en: {
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    fontSubset: 'latin',
    dateLocale: 'en-IN',
    currencyLocale: 'en-IN',
  },
  hi: {
    name: 'Hindi',
    nativeName: 'हिन्दी',
    direction: 'ltr',
    fontSubset: 'devanagari',
    dateLocale: 'hi-IN',
    currencyLocale: 'hi-IN',
  },
  ta: {
    name: 'Tamil',
    nativeName: 'தமிழ்',
    direction: 'ltr',
    fontSubset: 'tamil',
    dateLocale: 'ta-IN',
    currencyLocale: 'ta-IN',
  },
  te: {
    name: 'Telugu',
    nativeName: 'తెలుగు',
    direction: 'ltr',
    fontSubset: 'telugu',
    dateLocale: 'te-IN',
    currencyLocale: 'te-IN',
  },
  bn: {
    name: 'Bengali',
    nativeName: 'বাংলা',
    direction: 'ltr',
    fontSubset: 'bengali',
    dateLocale: 'bn-IN',
    currencyLocale: 'bn-IN',
  },
  gu: {
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    direction: 'ltr',
    fontSubset: 'gujarati',
    dateLocale: 'gu-IN',
    currencyLocale: 'gu-IN',
  },
  kn: {
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    direction: 'ltr',
    fontSubset: 'kannada',
    dateLocale: 'kn-IN',
    currencyLocale: 'kn-IN',
  },
  ml: {
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    direction: 'ltr',
    fontSubset: 'malayalam',
    dateLocale: 'ml-IN',
    currencyLocale: 'ml-IN',
  },
  pa: {
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    direction: 'ltr',
    fontSubset: 'gurmukhi',
    dateLocale: 'pa-IN',
    currencyLocale: 'pa-IN',
  },
  or: {
    name: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    direction: 'ltr',
    fontSubset: 'oriya',
    dateLocale: 'or-IN',
    currencyLocale: 'or-IN',
  },
};

/**
 * Checks whether a given string is a supported locale code.
 */
export function isSupportedLocale(value: string): value is SupportedLocale {
  return (supportedLocales as readonly string[]).includes(value);
}
