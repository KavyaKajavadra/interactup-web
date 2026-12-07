import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Moon, Search, Sun, X } from 'lucide-react';
import { COMMAND_ACTIONS } from '@/data/ecosystem';
import type { CommandAction } from '@/types';
import type { ThemeMode } from '@/hooks/useTheme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ACTIONS;
    return COMMAND_ACTIONS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q)),
    );
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function executeAction(action: CommandAction) {
    onClose();
    if (action.route) {
      navigate(action.route);
    } else if (action.externalUrl) {
      window.open(action.externalUrl, '_blank', 'noopener,noreferrer');
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredActions.length === 0 ? 0 : (prev + 1) % filteredActions.length,
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredActions.length === 0
          ? 0
          : (prev - 1 + filteredActions.length) % filteredActions.length,
      );
    } else if (e.key === 'Enter' && filteredActions[activeIndex]) {
      e.preventDefault();
      executeAction(filteredActions[activeIndex]);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search command palette"
    >
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]">
        {/* Search Bar */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4.5 w-4.5 shrink-0 text-[var(--ink-muted)]" />
          <label htmlFor="command-palette-search" className="sr-only">
            Search InteractUp routes, initiatives, and quick actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-search"
            name="command-palette-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a hub, initiative, immersion, or WhatsApp desk..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:shadow-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]">
              No matching pages or actions found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul role="listbox" aria-label="Command palette results" className="space-y-1">
              {filteredActions.map((action, index) => {
                const isSelected = index === activeIndex;
                return (
                  <li key={action.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => executeAction(action)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--accent-primary-soft)] text-[var(--ink-primary)]'
                          : 'hover:bg-[var(--bg-muted)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold">
                            {action.title}
                          </span>
                          <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                            {action.group}
                          </span>
                        </div>
                        <p className="truncate text-xs text-[var(--ink-secondary)]">
                          {action.subtitle}
                        </p>
                      </div>
                      {action.route ? (
                        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Palette Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-4 py-2.5 text-xs text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[10px]">
                ↑↓
              </kbd>{' '}
              Navigate
            </span>
            <span>
              <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[10px]">
                ↵
              </kbd>{' '}
              Open
            </span>
            <span>
              <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[10px]">
                Esc
              </kbd>{' '}
              Close
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" /> Light Mode
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" /> Dark Mode
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
