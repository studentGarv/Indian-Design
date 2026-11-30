'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Search as SearchIcon, Mic, MicOff, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { LiveRegion } from '@/lib/accessibility';
import { EmptyState } from './EmptyState';

export type SearchScope = 'public' | 'help' | 'account';

export interface SearchSuggestion {
  id: string;
  label: string;
  category?: string;
  scope?: SearchScope;
}

export interface SearchResultItem {
  id: string;
  title: string;
  description?: string;
  type: 'task' | 'help' | 'trust' | 'content' | 'account';
  href: string;
  scope?: SearchScope;
}

export interface SearchProps {
  scope?: SearchScope;
  placeholder?: string;
  label?: string;
  initialQuery?: string;
  suggestions?: SearchSuggestion[];
  results?: SearchResultItem[];
  hasSearched?: boolean;
  voiceEnabled?: boolean;
  alternativeQueries?: string[];
  browseCategoriesHref?: string;
  helpContactHref?: string;
  onQueryChange?: (query: string) => void;
  onSearch?: (query: string) => void;
  onSelectSuggestion?: (suggestion: SearchSuggestion) => void;
  className?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: {
    [index: number]: SpeechRecognitionResultLike;
  };
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

const SCOPE_LABELS: Record<SearchScope, string> = {
  public: 'Public services & information',
  help: 'Help & support articles',
  account: 'Your account records',
};

/**
 * Accessible Search component supporting all 10 scripts + Romanized Hindi/Hinglish,
 * 300ms debounced suggestions, Arrow/Enter keyboard navigation, optional voice input
 * with editable transcript, LiveRegion result counts, and zero-result recovery.
 */
export function Search({
  scope = 'public',
  placeholder = 'Search services, help, or topics…',
  label = 'Search',
  initialQuery = '',
  suggestions = [],
  results,
  hasSearched = false,
  voiceEnabled = false,
  alternativeQueries = [],
  browseCategoriesHref = '/tasks',
  helpContactHref = '/help',
  onQueryChange,
  onSearch,
  onSelectSuggestion,
  className,
}: SearchProps): React.ReactElement {
  const inputId = useId();
  const listboxId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Voice input state
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceTranscript, setVoiceTranscript] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  // 300ms debounce for suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      onQueryChange?.(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, onQueryChange]);

  // Enforce scope isolation: personal account records never appear in public scope
  const safeSuggestions = suggestions.filter((s) =>
    scope === 'public' ? s.scope !== 'account' : true
  );
  const filteredSuggestions =
    debouncedQuery.trim().length > 0
      ? safeSuggestions.filter((s) =>
          s.label.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
        )
      : [];

  const safeResults = (results ?? []).filter((item) =>
    scope === 'public' ? item.type !== 'account' && item.scope !== 'account' : true
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    onSearch?.(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || filteredSuggestions.length === 0) {
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < filteredSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : filteredSuggestions.length - 1
      );
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      const selected = filteredSuggestions[activeIndex];
      if (selected) {
        setQuery(selected.label);
        setIsOpen(false);
        setActiveIndex(-1);
        onSelectSuggestion?.(selected);
        onSearch?.(selected.label);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const startVoiceInput = () => {
    setVoiceError(null);
    const win = typeof window !== 'undefined' ? (window as unknown as Record<string, unknown>) : null;
    const SpeechRecognitionCtor =
      win &&
      ((win.SpeechRecognition as new () => SpeechRecognitionLike) ||
        (win.webkitSpeechRecognition as new () => SpeechRecognitionLike));

    if (!SpeechRecognitionCtor) {
      setVoiceError('Voice input is not supported in this browser. Please type your search instead.');
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? '';
        setVoiceTranscript(transcript);
        setQuery(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => {
        setIsListening(false);
        setVoiceError('Could not hear clearly. You can retry voice input or type your search.');
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceError('Voice input could not start. Please type your search instead.');
    }
  };

  const stopVoiceInput = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const resultAnnouncement =
    hasSearched && results !== undefined
      ? `${safeResults.length} ${safeResults.length === 1 ? 'result' : 'results'} for ${query}`
      : '';

  return (
    <div className={cn('w-full space-y-4', className)}>
      <LiveRegion politeness="polite">{resultAnnouncement}</LiveRegion>

      <div className="flex items-center justify-between text-xs text-content-secondary">
        <span>Search scope: {SCOPE_LABELS[scope]}</span>
      </div>

      <form onSubmit={handleSubmit} role="search" className="relative">
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <SearchIcon
              className="pointer-events-none absolute start-3 top-1/2 h-icon-md w-icon-md -translate-y-1/2 text-content-secondary"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="search"
              role="combobox"
              aria-expanded={isOpen && filteredSuggestions.length > 0}
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-activedescendant={
                activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
                setActiveIndex(-1);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="min-h-control-md w-full rounded-md border border-border-strong bg-bg-surface py-2 pe-10 ps-10 text-base text-content-primary placeholder:text-content-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery('');
                  setVoiceTranscript(null);
                  setIsOpen(false);
                }}
                className="absolute end-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-content-secondary hover:text-content-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-sm w-icon-sm" aria-hidden="true" />
              </button>
            )}
          </div>

          {voiceEnabled && (
            <button
              type="button"
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              aria-label={isListening ? 'Stop voice search' : 'Search by voice'}
              aria-pressed={isListening}
              className={cn(
                'inline-flex min-h-target min-w-target items-center justify-center rounded-md border px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isListening
                  ? 'border-error-fg bg-error-bg text-error-fg'
                  : 'border-action-secondary-border bg-bg-surface text-content-primary hover:bg-neutral-100'
              )}
            >
              {isListening ? (
                <MicOff className="h-icon-md w-icon-md" aria-hidden="true" />
              ) : (
                <Mic className="h-icon-md w-icon-md" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="submit"
            className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Search
          </button>
        </div>

        {isOpen && filteredSuggestions.length > 0 && (
          <ul
            id={listboxId}
            role="listbox"
            aria-label="Search suggestions"
            className="absolute z-dropdown mt-1 max-h-64 w-full overflow-auto rounded-md border border-border-default bg-bg-surface py-1 shadow-2"
          >
            {filteredSuggestions.map((suggestion, index) => (
              <li
                key={suggestion.id}
                id={`${listboxId}-option-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={() => {
                  setQuery(suggestion.label);
                  setIsOpen(false);
                  onSelectSuggestion?.(suggestion);
                  onSearch?.(suggestion.label);
                }}
                className={cn(
                  'flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm',
                  index === activeIndex
                    ? 'bg-primary-50 text-primary-900 font-medium'
                    : 'text-content-primary hover:bg-neutral-50'
                )}
              >
                <span>{suggestion.label}</span>
                {suggestion.category && (
                  <span className="text-xs text-content-secondary">
                    {suggestion.category}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </form>

      {isListening && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-md border border-info-fg/30 bg-info-bg px-3 py-2 text-sm text-info-fg"
        >
          <span>Listening… Speak now, or type directly in the search box.</span>
        </div>
      )}

      {voiceTranscript !== null && (
        <div className="rounded-md border border-border-default bg-bg-surface-subtle p-3 text-sm">
          <label htmlFor={`${inputId}-transcript`} className="block font-medium text-content-primary">
            Voice transcript (editable)
          </label>
          <input
            id={`${inputId}-transcript`}
            type="text"
            value={voiceTranscript}
            onChange={(e) => {
              setVoiceTranscript(e.target.value);
              setQuery(e.target.value);
            }}
            className="mt-1 min-h-control-sm w-full rounded-md border border-border-strong bg-bg-surface px-3 py-1.5 text-sm text-content-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
        </div>
      )}

      {voiceError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-warning-fg/30 bg-warning-bg px-3 py-2 text-sm text-warning-fg"
        >
          <span>{voiceError}</span>
          <button
            type="button"
            onClick={startVoiceInput}
            className="inline-flex min-h-target items-center gap-1 font-medium underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <RotateCcw className="h-icon-sm w-icon-sm" aria-hidden="true" />
            <span>Retry voice</span>
          </button>
        </div>
      )}

      {hasSearched && results !== undefined && safeResults.length === 0 && (
        <EmptyState
          title={`No results found for "${query}"`}
          description="Try checking your spelling, using fewer keywords, or browsing by category."
          action={{ label: 'Browse by category', href: browseCategoriesHref }}
          secondaryAction={{ label: 'Contact help & support', href: helpContactHref }}
        >
          {alternativeQueries.length > 0 && (
            <div className="space-y-2 text-sm">
              <p className="font-medium text-content-primary">Try searching for:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {alternativeQueries.map((alt) => (
                  <button
                    key={alt}
                    type="button"
                    onClick={() => {
                      setQuery(alt);
                      onSearch?.(alt);
                    }}
                    className="inline-flex min-h-target items-center rounded-full border border-border-default bg-bg-surface-subtle px-3 py-1 text-sm text-link hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    {alt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </EmptyState>
      )}
    </div>
  );
}
