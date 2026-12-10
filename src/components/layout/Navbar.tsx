import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Command,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PRIMARY_NAV_ROUTES } from '@/data/routes';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { Button } from '@/components/ui';
import type { ThemeMode } from '@/hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const ECOSYSTEM_DROPDOWN = [
  { label: 'Explore Initiatives', to: '/#ecosystem', desc: '8 core pillars of InteractUp' },
  { label: 'Opportunity Hub & Circle Finder', to: '/opportunities', desc: '14+ initiatives & 3-step match' },
  { label: '30s Speaker Booth & Streaks', to: '/passport', desc: 'Speech lab & Bronze → Gold ladder' },
  { label: 'Campus Immersion (Delhi)', to: '/campus', desc: '10 Mind Games & cohort budgeting' },
];

const COMMUNITY_DROPDOWN = [
  { label: 'About & National Impact', to: '/impact', desc: '5,000+ builders & milestones' },
  { label: 'Core Committee (2026–2027)', to: '/impact#committee', desc: 'Leadership & NGO volunteering' },
  { label: 'National Presence Map', to: '/#india-map', desc: 'Chapters & regional hubs' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'initiatives' | 'community' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenMenu(null);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2 rounded-full py-1 pr-1 transition-opacity hover:opacity-90 sm:gap-2.5 sm:pr-2"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#456BFF] to-[#8055FF] shadow-[0_6px_18px_-4px_rgba(69,107,255,0.6)]">
            <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none" aria-hidden="true">
              <circle cx="20" cy="20" r="5" fill="#32D6E9" />
              <circle cx="44" cy="20" r="5" fill="#F5F7FF" />
              <circle cx="32" cy="44" r="6" fill="#F5F7FF" />
              <path
                d="M23.5 23.5L30 39M40.5 23.5L34 39M25 20H39"
                stroke="#F5F7FF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-[var(--font-display)] text-[15px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              InteractUp
            </span>
            <span className="truncate font-mono-num text-[9px] font-medium tracking-widest text-[var(--accent-cyan)] uppercase">
              National Youth Ecosystem
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full bg-[var(--bg-well)] p-1 shadow-[inset_0_0_0_1px_var(--border-subtle)] xl:flex"
        >
          <NavLink
            to="/"
            end
            className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
              pathname === '/'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {pathname === '/' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(245,247,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">Home</span>
          </NavLink>

          <NavLink
            to="/impact"
            className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
              pathname === '/impact'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {pathname === '/impact' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(245,247,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">About</span>
          </NavLink>

          {/* Initiatives Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'initiatives' ? null : 'initiatives'))}
              aria-expanded={openMenu === 'initiatives'}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                openMenu === 'initiatives' || pathname === '/passport' || pathname === '/campus'
                  ? 'text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span>Initiatives</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'initiatives' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openMenu === 'initiatives' && (
              <div className="absolute left-0 top-11 w-72 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-elevated)]">
                {ECOSYSTEM_DROPDOWN.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--bg-muted)]"
                  >
                    <p className="text-sm font-medium text-[var(--ink-primary)]">
                      {item.label}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/opportunities"
            className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
              pathname === '/opportunities'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {pathname === '/opportunities' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(245,247,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">Opportunities</span>
          </NavLink>

          <NavLink
            to="/events"
            className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
              pathname === '/events'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {pathname === '/events' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(245,247,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">Events</span>
          </NavLink>

          {/* Community Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'community' ? null : 'community'))}
              aria-expanded={openMenu === 'community'}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                openMenu === 'community'
                  ? 'text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span>Community</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'community' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openMenu === 'community' && (
              <div className="absolute left-0 top-11 w-68 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-elevated)]">
                {COMMUNITY_DROPDOWN.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--bg-muted)]"
                  >
                    <p className="text-sm font-medium text-[var(--ink-primary)]">
                      {item.label}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/partners"
            className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
              pathname === '/partners'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {pathname === '/partners' && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-full bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(245,247,255,0.12),inset_0_0_0_1px_var(--border-strong)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">Partners</span>
          </NavLink>

          <Link
            to="/#contact"
            className="rounded-full px-3 py-1.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Contact
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick search command palette"
            className="hidden h-10 items-center gap-2 rounded-full bg-[var(--bg-well)] px-3 text-xs font-medium text-[var(--ink-secondary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Search</span>
            <kbd className="inline-flex items-center gap-0.5 rounded-full bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-num text-[10px] font-medium text-[var(--ink-muted)] shadow-[inset_0_0_0_1px_var(--border-subtle)]">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-well)] text-[var(--ink-secondary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <div className="hidden sm:block">
            <Button
              href={OFFICIAL_LINKS.whatsappCommunity}
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
            >
              Join InteractUp
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-well)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 shadow-[var(--shadow-elevated)] xl:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1.5 sm:grid-cols-2">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[var(--bg-muted)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]/60'
                }`
              }
            >
              Home
            </NavLink>
            {PRIMARY_NAV_ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--bg-muted)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]/60'
                  }`
                }
              >
                {route.label}
              </NavLink>
            ))}
            <Link
              to="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]/60"
            >
              Contact
            </Link>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:flex-row">
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Search className="h-4 w-4" />}
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="flex-1 justify-start"
            >
              Quick Search (⌘K)
            </Button>
            <Button
              href={OFFICIAL_LINKS.whatsappCommunity}
              variant="primary"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
              className="flex-1"
            >
              Join InteractUp
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
