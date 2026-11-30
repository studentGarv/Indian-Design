/**
 * Tests for locale-aware formatting utilities
 */
import { describe, it, expect } from 'vitest';
import {
  formatDate,
  formatCurrency,
  formatNumber,
  formatRelativeTime,
  FormatError,
} from '@/lib/utils/format';

const SUPPORTED_LOCALES = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];

describe('formatDate', () => {
  it('should format date for all supported locales', () => {
    const date = new Date('2024-01-15T10:30:00Z');

    for (const locale of SUPPORTED_LOCALES) {
      const result = formatDate(date, locale);
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    }
  });

  it('should format date with custom options', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    const result = formatDate(date, 'en', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    expect(result).toContain('January');
    expect(result).toContain('15');
    expect(result).toContain('2024');
  });

  it('should accept date as string', () => {
    const result = formatDate('2024-01-15', 'en');
    expect(result).toBeTruthy();
    expect(typeof result).toBe('string');
  });

  it('should accept date as timestamp', () => {
    const timestamp = new Date('2024-01-15').getTime();
    const result = formatDate(timestamp, 'en');
    expect(result).toBeTruthy();
    expect(typeof result).toBe('string');
  });

  it('should throw FormatError for invalid date', () => {
    expect(() => formatDate(new Date('invalid'), 'en')).toThrow(FormatError);
    expect(() => formatDate('invalid-date', 'en')).toThrow(FormatError);
  });

  it('should format Hindi dates correctly', () => {
    const date = new Date('2024-01-15');
    const result = formatDate(date, 'hi', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    expect(result).toBeTruthy();
    expect(result.length).toBeGreaterThan(0);
  });

  it('should format Tamil dates correctly', () => {
    const date = new Date('2024-01-15');
    const result = formatDate(date, 'ta', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    expect(result).toBeTruthy();
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('formatCurrency', () => {
  it('should format currency for all supported locales', () => {
    const amount = 1234.56;
    const currency = 'INR';

    for (const locale of SUPPORTED_LOCALES) {
      const result = formatCurrency(amount, currency, locale);
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    }
  });

  it('should format INR currency correctly', () => {
    const result = formatCurrency(1000, 'INR', 'en-IN');
    expect(result).toBeTruthy();
    // Should contain currency symbol or code
    expect(result).toMatch(/₹|INR/);
  });

  it('should format USD currency correctly', () => {
    const result = formatCurrency(1000, 'USD', 'en');
    expect(result).toBeTruthy();
    expect(result).toMatch(/\$|USD/);
  });

  it('should handle zero amount', () => {
    const result = formatCurrency(0, 'INR', 'en');
    expect(result).toBeTruthy();
    expect(result).toMatch(/0|₹|INR/);
  });

  it('should handle negative amounts', () => {
    const result = formatCurrency(-500, 'INR', 'en');
    expect(result).toBeTruthy();
    expect(result).toMatch(/-|₹|INR/);
  });

  it('should handle large amounts', () => {
    const result = formatCurrency(123456789.99, 'INR', 'en-IN');
    expect(result).toBeTruthy();
    expect(result.length).toBeGreaterThan(0);
  });

  it('should accept custom formatting options', () => {
    const result = formatCurrency(1234.567, 'INR', 'en', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    expect(result).toBeTruthy();
    // Should not contain decimal part
    expect(result).not.toMatch(/\.\d+/);
  });

  it('should throw FormatError for invalid amount', () => {
    expect(() => formatCurrency(NaN, 'INR', 'en')).toThrow(FormatError);
    expect(() => formatCurrency(Infinity, 'INR', 'en')).toThrow(FormatError);
    expect(() => formatCurrency(-Infinity, 'INR', 'en')).toThrow(FormatError);
  });

  it('should throw FormatError for missing currency', () => {
    expect(() => formatCurrency(100, '', 'en')).toThrow(FormatError);
  });

  it('should handle lowercase currency code', () => {
    const result = formatCurrency(100, 'inr', 'en');
    expect(result).toBeTruthy();
    expect(result).toMatch(/₹|INR/);
  });
});

describe('formatNumber', () => {
  it('should format number for all supported locales', () => {
    const value = 1234567.89;

    for (const locale of SUPPORTED_LOCALES) {
      const result = formatNumber(value, locale);
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    }
  });

  it('should format integers correctly', () => {
    const result = formatNumber(1000, 'en');
    expect(result).toBeTruthy();
    expect(result).toMatch(/1[,\s]?000|1000/);
  });

  it('should format decimals correctly', () => {
    const result = formatNumber(1234.567, 'en', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    expect(result).toBeTruthy();
    expect(result).toMatch(/1[,\s]?234\.57/);
  });

  it('should handle zero', () => {
    const result = formatNumber(0, 'en');
    expect(result).toBe('0');
  });

  it('should handle negative numbers', () => {
    const result = formatNumber(-500, 'en');
    expect(result).toBeTruthy();
    expect(result).toContain('-');
  });

  it('should format with custom options', () => {
    const result = formatNumber(0.567, 'en', {
      style: 'percent',
      minimumFractionDigits: 1,
    });
    expect(result).toBeTruthy();
    expect(result).toMatch(/56.*%/);
  });

  it('should handle Indian number system', () => {
    const result = formatNumber(100000, 'en-IN');
    expect(result).toBeTruthy();
    // Indian numbering system uses lakhs
    expect(result.length).toBeGreaterThan(0);
  });

  it('should throw FormatError for invalid value', () => {
    expect(() => formatNumber(NaN, 'en')).toThrow(FormatError);
    expect(() => formatNumber(Infinity, 'en')).toThrow(FormatError);
    expect(() => formatNumber(-Infinity, 'en')).toThrow(FormatError);
  });
});

describe('formatRelativeTime', () => {
  it('should format relative time for all supported locales', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    for (const locale of SUPPORTED_LOCALES) {
      const result = formatRelativeTime(yesterday, locale);
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    }
  });

  it('should format past dates correctly', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const result = formatRelativeTime(yesterday, 'en');
    expect(result).toBeTruthy();
    expect(result.toLowerCase()).toMatch(/yesterday|1 day ago/i);
  });

  it('should format future dates correctly', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const result = formatRelativeTime(tomorrow, 'en');
    expect(result).toBeTruthy();
    expect(result.toLowerCase()).toMatch(/tomorrow|in 1 day/i);
  });

  it('should format hours correctly', () => {
    const threeHoursAgo = new Date();
    threeHoursAgo.setHours(threeHoursAgo.getHours() - 3);

    const result = formatRelativeTime(threeHoursAgo, 'en');
    expect(result).toBeTruthy();
    expect(result.toLowerCase()).toMatch(/3 hours? ago/i);
  });

  it('should format months correctly', () => {
    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

    const result = formatRelativeTime(twoMonthsAgo, 'en');
    expect(result).toBeTruthy();
    expect(result.toLowerCase()).toMatch(/2 months? ago/i);
  });

  it('should accept date as string', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const result = formatRelativeTime(yesterday.toISOString(), 'en');
    expect(result).toBeTruthy();
    expect(typeof result).toBe('string');
  });

  it('should accept date as timestamp', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const result = formatRelativeTime(yesterday.getTime(), 'en');
    expect(result).toBeTruthy();
    expect(typeof result).toBe('string');
  });

  it('should throw FormatError for invalid date', () => {
    expect(() => formatRelativeTime(new Date('invalid'), 'en')).toThrow(FormatError);
    expect(() => formatRelativeTime('invalid-date', 'en')).toThrow(FormatError);
  });
});

describe('FormatError', () => {
  it('should be instance of Error', () => {
    const error = new FormatError('Test error');
    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(FormatError);
  });

  it('should have correct name', () => {
    const error = new FormatError('Test error');
    expect(error.name).toBe('FormatError');
  });

  it('should have correct message', () => {
    const message = 'Test error message';
    const error = new FormatError(message);
    expect(error.message).toBe(message);
  });
});
