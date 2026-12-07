import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Moon, Search, Sun, X } from 'lucide-react';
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
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#18151e] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            <svg
              viewBox="0 0 64 64"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="5" fill="#34D399" />
              <circle cx="44" cy="20" r="5" fill="#A78BFA" />
              <circle cx="32" cy="44" r="6" fill="#F6F4F9" />
              <path
                d="M23.5 23.5L30 39M40.5 23.5L34 39M25 20H39"
                stroke="#C4B5FD"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-[var(--font-display)] text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              InteractUp
            </span>
            <span className="hidden font-mono-num text-[10px] font-medium tracking-wider text-[var(--ink-muted)] uppercase sm:inline">
              Atlas
            </span>
          </span>
        </Link>

        {/* Desktop Glass Pill Dock */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full bg-[var(--bg-well)] p-1 shadow-[inset_0_0_0_1px_var(--border-subtle)] lg:flex"
        >
          {PRIMARY_NAV_ROUTES.map((route) => {
            const isActive = pathname === route.path;
            return (
              <NavLink
                key={route.path}
                to={route.path}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{route.shortLabel}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick search command palette"
            className="hidden h-9 items-center gap-2 rounded-full bg-[var(--bg-well)] px-3.5 text-xs font-medium text-[var(--ink-secondary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="inline-flex items-center gap-0.5 rounded-full bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[10px] font-medium text-[var(--ink-muted)] shadow-[inset_0_0_0_1px_var(--border-subtle)]">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-well)] text-[var(--ink-secondary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-well)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] lg:hidden cursor-pointer"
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
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[var(--bg-muted)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]/60'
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
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--bg-muted)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]/60'
                  }`
                }
              >
                <span>{route.label}</span>
                <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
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
