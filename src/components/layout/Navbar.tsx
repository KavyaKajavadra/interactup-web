import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Command, Menu, Moon, Search, Sun, X, ArrowUpRight } from 'lucide-react';
import { PRIMARY_NAV_ROUTES } from '@/data/routes';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { Button } from '@/components/ui';
import type { ThemeMode } from '@/hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#090d16] border border-indigo-500/35 shadow-xs">
            <svg
              viewBox="0 0 64 64"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="5" fill="#10B981" />
              <circle cx="44" cy="20" r="5" fill="#4F46E5" />
              <circle cx="32" cy="44" r="6" fill="#F8FAFC" />
              <path
                d="M23.5 23.5L30 39M40.5 23.5L34 39M25 20H39"
                stroke="#818CF8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[var(--font-display)] text-base font-extrabold tracking-tight text-[var(--ink-primary)]">
              INTERACTUP
            </span>
            <span className="text-[10px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Ecosystem Atlas
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ROUTES.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]'
                }`
              }
            >
              {route.shortLabel}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick search command palette"
            className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="inline-flex items-center gap-0.5 rounded bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono-num text-[10px] font-semibold text-[var(--ink-muted)]">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Button
            href={OFFICIAL_LINKS.whatsappCommunity}
            variant="primary"
            size="sm"
            rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
            className="hidden md:inline-flex"
          >
            Join Community
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                }`
              }
            >
              Ecosystem Home
            </NavLink>
            {PRIMARY_NAV_ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                  }`
                }
              >
                <span>{route.label}</span>
                <span className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {route.owner}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4">
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Search className="h-4 w-4" />}
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="w-full justify-start"
            >
              Quick Search (⌘K)
            </Button>
            <Button
              href={OFFICIAL_LINKS.whatsappCommunity}
              variant="primary"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
              className="w-full"
            >
              Join Official WhatsApp
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
