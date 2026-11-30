/**
 * Locale-aware formatting utilities using Intl APIs
 * @module lib/utils/format
 */

/**
 * Custom error for formatting failures
 */
export class FormatError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FormatError';
  }
}

/**
 * Format a date according to locale conventions
 * @param date - Date to format
 * @param locale - BCP 47 locale code (e.g., 'en', 'hi', 'ta')
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 * @throws {FormatError} If date is invalid or locale is unsupported
 */
export function formatDate(
  date: Date | string | number,
  locale: string,
  options?: Intl.DateTimeFormatOptions
): string {
  try {
    const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;

    if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
      throw new FormatError('Invalid date provided');
    }

    const formatted = new Intl.DateTimeFormat(locale, options).format(dateObj);

    if (!formatted || formatted.trim() === '') {
      throw new FormatError('Date formatting produced empty result');
    }

    return formatted;
  } catch (error) {
    if (error instanceof FormatError) {
      throw error;
    }
    throw new FormatError(
      `Failed to format date for locale "${locale}": ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Format a currency amount according to locale conventions
 * @param amount - Numeric amount to format
 * @param currency - ISO 4217 currency code (e.g., 'INR', 'USD')
 * @param locale - BCP 47 locale code
 * @param options - Intl.NumberFormat options
 * @returns Formatted currency string
 * @throws {FormatError} If amount is invalid or currency/locale is unsupported
 */
export function formatCurrency(
  amount: number,
  currency: string,
  locale: string,
  options?: Intl.NumberFormatOptions
): string {
  try {
    if (typeof amount !== 'number' || !isFinite(amount)) {
      throw new FormatError('Invalid amount provided: must be a finite number');
    }

    if (!currency || currency.trim() === '') {
      throw new FormatError('Currency code is required');
    }

    const formatted = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.toUpperCase(),
      ...options,
    }).format(amount);

    if (!formatted || formatted.trim() === '') {
      throw new FormatError('Currency formatting produced empty result');
    }

    return formatted;
  } catch (error) {
    if (error instanceof FormatError) {
      throw error;
    }
    throw new FormatError(
      `Failed to format currency for locale "${locale}" and currency "${currency}": ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Format a number according to locale conventions
 * @param value - Numeric value to format
 * @param locale - BCP 47 locale code
 * @param options - Intl.NumberFormat options
 * @returns Formatted number string
 * @throws {FormatError} If value is invalid or locale is unsupported
 */
export function formatNumber(
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string {
  try {
    if (typeof value !== 'number' || !isFinite(value)) {
      throw new FormatError('Invalid value provided: must be a finite number');
    }

    const formatted = new Intl.NumberFormat(locale, options).format(value);

    if (!formatted || formatted.trim() === '') {
      throw new FormatError('Number formatting produced empty result');
    }

    return formatted;
  } catch (error) {
    if (error instanceof FormatError) {
      throw error;
    }
    throw new FormatError(
      `Failed to format number for locale "${locale}": ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Format a relative time (e.g., "2 days ago", "in 3 hours")
 * @param date - Date to compare with now
 * @param locale - BCP 47 locale code
 * @param options - Intl.RelativeTimeFormat options
 * @returns Formatted relative time string
 */
export function formatRelativeTime(
  date: Date | string | number,
  locale: string,
  options?: Intl.RelativeTimeFormatOptions
): string {
  try {
    const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;

    if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
      throw new FormatError('Invalid date provided');
    }

    const now = new Date();
    const diffInSeconds = Math.floor((dateObj.getTime() - now.getTime()) / 1000);

    // Choose appropriate unit
    const units: Array<{ unit: Intl.RelativeTimeFormatUnit; seconds: number }> = [
      { unit: 'year', seconds: 31536000 },
      { unit: 'month', seconds: 2592000 },
      { unit: 'week', seconds: 604800 },
      { unit: 'day', seconds: 86400 },
      { unit: 'hour', seconds: 3600 },
      { unit: 'minute', seconds: 60 },
      { unit: 'second', seconds: 1 },
    ];

    for (const { unit, seconds } of units) {
      if (Math.abs(diffInSeconds) >= seconds) {
        const value = Math.round(diffInSeconds / seconds);
        return new Intl.RelativeTimeFormat(locale, options).format(value, unit);
      }
    }

    // Less than a second
    return new Intl.RelativeTimeFormat(locale, options).format(0, 'second');
  } catch (error) {
    if (error instanceof FormatError) {
      throw error;
    }
    throw new FormatError(
      `Failed to format relative time for locale "${locale}": ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
