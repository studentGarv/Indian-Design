'use client';

import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Languages, ChevronDown, Check, Search as SearchIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { supportedLocales, localeMetadata, isSupportedLocale } from '@/lib/i18n/config';
import type { LanguageOption } from './types';

export interface LanguageSelectorProps {
  /** Currently active locale code */
  currentLocale: string;
  /** Optional list of locales; defaults to all 10 configured locales */
  locales?: LanguageOption[];
  /** Optional callback invoked when locale changes */
  onLocaleChange?: (locale: string) => void;
  /** Optional server-side persistence callback for authenticated users */
  onPersistPreference?: (locale: string) => Promise<void> | void;
  /** Explicit translation availability flag (shows disclosure if false) */
  isTranslationAvailable?: boolean;
  /** Fallback locale code when translation is unavailable */
  fallbackLocale?: string;
  /** Optional accessible label */
  ariaLabel?: string;
  /** Additional className */
  className?: string;
}

const DEFAULT_LOCALES: LanguageOption[] = supportedLocales.map((code) => ({
  code,
  name: localeMetadata[code].name,
  nativeName: localeMetadata[code].nativeName,
}));

function buildLocalizedPath(pathname: string, nextLocale: string): string {
  const segments = pathname.split('/');
  if (segments.length > 1 && isSupportedLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join('/') || `/${nextLocale}`;
  }
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `/${nextLocale}${normalized === '/' ? '' : normalized}`;
}

function setLocaleCookie(locale: string): void {
  if (typeof document !== 'undefined') {
    document.cookie = `NEXT_LOCALE=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
  }
}

/**
 * LanguageSelector — Multilingual switcher displaying native script names.
 * - Uses searchable dropdown for >5 languages, simple list for <=5 languages.
 * - Persists preference via cookie and optional server-side callback.
 * - Uses router.replace() for in-place localized navigation.
 * - Never uses country flags as language identifiers.
 * - Shows explicit ContentAvailability disclosure when translation is unavailable.
 */
export function LanguageSelector({
  currentLocale,
  locales = DEFAULT_LOCALES,
  onLocaleChange,
  onPersistPreference,
  isTranslationAvailable = true,
  fallbackLocale = 'en',
  ariaLabel = 'Change language',
  className,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [disclosureDismissed, setDisclosureDismissed] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();
  const searchId = useId();

  const useSearchableDropdown = locales.length > 5;
  const activeOption = locales.find((l) => l.code === currentLocale) ??
    locales[0] ?? { code: currentLocale, name: currentLocale, nativeName: currentLocale };

  const fallbackOption = locales.find((l) => l.code === fallbackLocale);

  const filteredLocales = query.trim()
    ? locales.filter((l) => {
        const q = query.trim().toLowerCase();
        return (
          l.nativeName.toLowerCase().includes(q) ||
          l.name.toLowerCase().includes(q) ||
          l.code.toLowerCase().includes(q)
        );
      })
    : locales;

  const closeDropdown = useCallback((returnFocus = false) => {
    setIsOpen(false);
    setQuery('');
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (useSearchableDropdown) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeDropdown(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDropdown(true);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, useSearchableDropdown, closeDropdown]);

  const handleSelectLocale = async (nextLocale: string) => {
    setLocaleCookie(nextLocale);
    if (onPersistPreference) {
      await onPersistPreference(nextLocale);
    }
    if (onLocaleChange) {
      onLocaleChange(nextLocale);
    } else if (router && pathname) {
      router.replace(buildLocalizedPath(pathname, nextLocale));
    }
    closeDropdown(true);
  };

  return (
    <div ref={containerRef} className={cn('relative inline-flex flex-col items-start', className)}>
      {!useSearchableDropdown ? (
        <div role="group" aria-label={ariaLabel} className="flex flex-wrap items-center gap-1">
          <span className="inline-flex items-center gap-1 text-xs text-content-secondary me-1">
            <Languages className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
          </span>
          {locales.map((locale) => {
            const isSelected = locale.code === currentLocale;
            return (
              <button
                key={locale.code}
                type="button"
                lang={locale.code}
                aria-pressed={isSelected}
                onClick={() => handleSelectLocale(locale.code)}
                className={cn(
                  'min-h-target min-w-target px-3 py-2 rounded-md text-sm transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                  isSelected
                    ? 'bg-primary-50 text-action-primary font-semibold underline underline-offset-4 border border-action-primary'
                    : 'bg-bg-surface text-content-primary font-medium border border-border-default hover:bg-bg-surface-subtle'
                )}
              >
                {locale.nativeName}
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <button
            ref={triggerRef}
            type="button"
            aria-label={`${ariaLabel}: ${activeOption.nativeName}`}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={listId}
            onClick={() => setIsOpen((prev) => !prev)}
            className={cn(
              'inline-flex items-center gap-2 min-h-target min-w-target px-3 py-2 rounded-md border border-border-default bg-bg-surface text-sm font-medium text-content-primary transition-colors duration-fast',
              'hover:bg-bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2'
            )}
          >
            <Languages
              className="h-icon-sm w-icon-sm shrink-0 text-content-secondary"
              aria-hidden={true}
            />
            <span lang={activeOption.code}>{activeOption.nativeName}</span>
            <ChevronDown
              className={cn(
                'h-icon-sm w-icon-sm shrink-0 text-content-secondary transition-transform duration-fast',
                isOpen && 'rotate-180'
              )}
              aria-hidden={true}
            />
          </button>

          {isOpen && (
            <div className="absolute end-0 top-full mt-1 w-64 z-dropdown rounded-md border border-border-default bg-bg-surface shadow-2 p-2">
              <div className="relative mb-2">
                <label htmlFor={searchId} className="sr-only">
                  Search languages
                </label>
                <SearchIcon
                  className="absolute start-3 top-1/2 -translate-y-1/2 h-icon-sm w-icon-sm text-content-secondary pointer-events-none"
                  aria-hidden={true}
                />
                <input
                  id={searchId}
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search language…"
                  className="w-full min-h-control-sm ps-9 pe-3 py-1 rounded-sm border border-border-default bg-bg-page text-sm text-content-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                />
              </div>

              <ul
                id={listId}
                role="listbox"
                aria-label={ariaLabel}
                className="max-h-60 overflow-y-auto list-none m-0 p-0 space-y-1"
              >
                {filteredLocales.map((locale) => {
                  const isSelected = locale.code === currentLocale;
                  return (
                    <li key={locale.code} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        lang={locale.code}
                        onClick={() => handleSelectLocale(locale.code)}
                        className={cn(
                          'w-full flex items-center justify-between min-h-target px-3 py-2 rounded-sm text-start text-sm transition-colors duration-fast',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                          isSelected
                            ? 'bg-primary-50 text-action-primary font-semibold'
                            : 'text-content-primary hover:bg-bg-surface-subtle'
                        )}
                      >
                        <span>
                          <span className="block">{locale.nativeName}</span>
                          {locale.nativeName !== locale.name && (
                            <span className="block text-xs text-content-secondary">
                              {locale.name}
                            </span>
                          )}
                        </span>
                        {isSelected && (
                          <Check
                            className="h-icon-sm w-icon-sm shrink-0 text-action-primary"
                            aria-hidden={true}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
                {filteredLocales.length === 0 && (
                  <li className="px-3 py-2 text-sm text-content-secondary">
                    No matching languages
                  </li>
                )}
              </ul>
            </div>
          )}
        </>
      )}

      {!isTranslationAvailable && !disclosureDismissed && (
        <div
          role="status"
          className="mt-2 flex items-start gap-2 rounded-md border border-border-default bg-info-bg text-info-fg p-3 text-xs"
        >
          <AlertCircle className="h-icon-sm w-icon-sm shrink-0 mt-0.5" aria-hidden={true} />
          <div className="flex-1">
            <p>
              This information is not yet available in {activeOption.nativeName}. Showing{' '}
              {fallbackOption?.nativeName ?? fallbackLocale}.
            </p>
            <button
              type="button"
              onClick={() => setDisclosureDismissed(true)}
              className="mt-1 underline font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
            >
              Continue in {fallbackOption?.nativeName ?? fallbackLocale}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
