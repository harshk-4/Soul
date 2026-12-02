'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LANGUAGE_OPTIONS, type Locale } from '@/locales';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface LanguageSwitcherProps {
  className?: string;
  align?: 'left' | 'right';
}

export function LanguageSwitcher({
  className,
  align = 'right',
}: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  const currentLanguage =
    LANGUAGE_OPTIONS.find((item) => item.code === locale) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextLocale: Locale) => {
    setLocale(nextLocale);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        const activeIndex = LANGUAGE_OPTIONS.findIndex(
          (item) => item.code === locale
        );
        requestAnimationFrame(() => {
          optionRefs.current[activeIndex >= 0 ? activeIndex : 0]?.focus();
        });
      }
    }
  };

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = LANGUAGE_OPTIONS.length;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      optionRefs.current[(index + 1) % count]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      optionRefs.current[(index - 1 + count) % count]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      optionRefs.current[count - 1]?.focus();
    } else if (event.key === 'Tab') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative shrink-0', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={`${t.common.selectLanguage}: ${currentLanguage.nativeName}`}
        className={cn(
          'inline-flex items-center gap-1.5 sm:gap-2 rounded-full border transition-all duration-200',
          'px-2.5 sm:px-3.5 py-1.5 sm:py-2 min-h-[34px] sm:min-h-[38px]',
          'bg-surface/95 hover:bg-surface-alt text-primary',
          'border-outline-variant hover:border-primary/40',
          'text-[11px] sm:text-[13px] font-sans font-medium whitespace-nowrap',
          'shadow-[0_1px_3px_rgba(31,42,36,0.04)]',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
          isOpen && 'border-primary/45 bg-surface-alt'
        )}
      >
        <Globe
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary shrink-0"
          aria-hidden="true"
        />
        <span className="sm:hidden uppercase tracking-wide">
          {currentLanguage.shortCode}
        </span>
        <span className="hidden sm:inline">{currentLanguage.nativeName}</span>
        <ChevronDown
          className={cn(
            'w-3 h-3 sm:w-3.5 sm:h-3.5 text-on-surface-variant transition-transform duration-200 shrink-0',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <div
        id={listboxId}
        role="listbox"
        aria-label={t.common.languageLabel}
        aria-hidden={!isOpen}
        className={cn(
          'absolute top-full mt-2 z-50 w-48 max-w-[calc(100vw-1.5rem)]',
          'rounded-2xl bg-surface border border-outline-variant/90',
          'shadow-[0_14px_36px_-10px_rgba(31,42,36,0.18)] p-1.5',
          'transition-all duration-200 ease-out',
          align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left',
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 scale-95 -translate-y-1 pointer-events-none invisible'
        )}
      >
        {LANGUAGE_OPTIONS.map((option, index) => {
          const isSelected = option.code === locale;
          return (
            <button
              key={option.code}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={isSelected}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => handleSelect(option.code)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
              className={cn(
                'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left',
                'font-sans text-[13px] sm:text-sm transition-colors duration-150',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isSelected
                  ? 'bg-secondary-container/45 text-primary font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-alt hover:text-primary'
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="text-base leading-none shrink-0" aria-hidden="true">
                  {option.flag}
                </span>
                <span className="truncate">{option.nativeName}</span>
              </span>
              {isSelected && (
                <Check
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default LanguageSwitcher;
