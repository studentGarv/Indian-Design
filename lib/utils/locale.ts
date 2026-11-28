/**
 * Locale utility functions for the Indian Context Website Framework
 * 
 * Supported locales: English, Hindi, Tamil, Telugu, Bengali, Gujarati, 
 * Kannada, Malayalam, Punjabi, and Odia
 */

/**
 * All supported locale codes in the framework
 */
export const SUPPORTED_LOCALES = [
  'en', // English
  'hi', // Hindi (Devanagari)
  'ta', // Tamil
  'te', // Telugu
  'bn', // Bengali
  'gu', // Gujarati
  'kn', // Kannada
  'ml', // Malayalam
  'pa', // Punjabi (Gurmukhi)
  'or', // Odia
] as const;

export type SupportedLocale = typeof SUPPORTED_LOCALES[number];

/**
 * Extracts and validates a locale code from a URL pathname.
 * 
 * This function checks if the first path segment of a pathname matches
 * one of the supported locale codes. It is used by middleware for locale
 * detection and routing.
 * 
 * @param pathname - The URL pathname to extract locale from (e.g., '/hi/about' or '/about')
 * @returns The matched locale code if found and supported, otherwise null
 * 
 * @example
 * extractLocaleFromPathname('/hi/about') // returns 'hi'
 * extractLocaleFromPathname('/about') // returns null
 * extractLocaleFromPathname('/fr/about') // returns null (unsupported)
 * extractLocaleFromPathname('') // returns null
 * extractLocaleFromPathname('/') // returns null
 */
export function extractLocaleFromPathname(pathname: string): string | null {
  // Handle empty or root-only paths
  if (!pathname || pathname === '/') {
    return null;
  }

  // Remove leading slash and split into segments
  const segments = pathname.replace(/^\//, '').split('/');
  
  // Get the first segment (potential locale)
  const firstSegment = segments[0];
  
  // Check if it matches a supported locale
  if (SUPPORTED_LOCALES.includes(firstSegment as SupportedLocale)) {
    return firstSegment;
  }
  
  return null;
}

/**
 * Language preference entry with quality value
 */
interface LanguagePreference {
  locale: string;
  quality: number;
}

/**
 * Negotiates the best matching locale from an Accept-Language header value.
 * 
 * This function parses the Accept-Language header, which includes language
 * preferences with optional quality values (q), and returns the highest-priority
 * locale that matches one of the supported locales. Region codes are ignored
 * during matching (e.g., 'hi-IN' matches 'hi').
 * 
 * Quality values range from 0.0 to 1.0, with 1.0 being the default if not specified.
 * Higher quality values indicate higher preference.
 * 
 * @param headerValue - The Accept-Language header value (e.g., 'en-US,en;q=0.9,hi;q=0.8')
 * @param supportedLocales - Array of supported locale codes to match against
 * @returns The best matching locale code, or null if no match is found
 * 
 * @example
 * negotiateLocale('hi-IN,en;q=0.9', ['en', 'hi', 'ta']) // returns 'hi'
 * negotiateLocale('en-US,en;q=0.9,hi;q=0.8', ['en', 'hi']) // returns 'en'
 * negotiateLocale('fr-FR', ['en', 'hi', 'ta']) // returns null
 * negotiateLocale('ta-IN;q=0.8,hi;q=0.9', ['en', 'hi', 'ta']) // returns 'hi'
 * negotiateLocale(null, ['en', 'hi']) // returns null
 * negotiateLocale('', ['en', 'hi']) // returns null
 */
export function negotiateLocale(
  headerValue: string | null,
  supportedLocales: string[]
): string | null {
  // Handle null or empty header
  if (!headerValue || headerValue.trim() === '') {
    return null;
  }

  // Parse the Accept-Language header into language preferences
  const preferences: LanguagePreference[] = headerValue
    .split(',')
    .map(item => {
      const trimmed = item.trim();
      if (!trimmed) return null;

      // Split on semicolon to separate locale from quality value
      const parts = trimmed.split(';');
      const locale = parts[0].trim();

      // Extract quality value if present (format: q=0.9)
      let quality = 1.0; // Default quality if not specified
      if (parts.length > 1) {
        const qMatch = parts[1].match(/q\s*=\s*([\d.]+)/i);
        if (qMatch) {
          const parsedQ = parseFloat(qMatch[1]);
          // Validate quality value is in valid range [0, 1]
          if (isNaN(parsedQ) || parsedQ < 0 || parsedQ > 1) {
            // Invalid quality value - skip this entry
            return null;
          }
          quality = parsedQ;
        } else if (parts[1].trim().match(/q\s*=/i)) {
          // Has "q=" but no valid number - malformed, skip this entry
          return null;
        }
      }

      return { locale, quality };
    })
    .filter((pref): pref is LanguagePreference => pref !== null);

  // Sort by quality value (highest first)
  preferences.sort((a, b) => b.quality - a.quality);

  // Find the first preference that matches a supported locale
  for (const pref of preferences) {
    // Extract base language code (ignore region codes like 'hi-IN' -> 'hi')
    const baseLocale = pref.locale.split('-')[0].toLowerCase();

    // Check if this base locale is supported
    if (supportedLocales.includes(baseLocale)) {
      return baseLocale;
    }
  }

  // No match found
  return null;
}
