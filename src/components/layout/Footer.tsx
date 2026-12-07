import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ROUTE_REGISTRY } from '@/data/routes';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { Badge, Button } from '@/components/ui';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#120f17] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none" aria-hidden="true">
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
              <span className="font-[var(--font-display)] text-[15px] font-semibold tracking-[-0.02em]">
                InteractUp
              </span>
            </div>
            <p className="max-w-sm text-sm text-[var(--ink-secondary)]">
              A student-and-builder ecosystem connecting 5,000+ members, 45+ chapters,
              educational institutions, and corporate partners through communication labs,
              peer circles, and experiential immersion.
            </p>
            <Badge tone="emerald">100% Free Core Student Initiatives</Badge>
          </div>

          {/* Ecosystem Routes */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Ecosystem
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ROUTE_REGISTRY.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Community Portals */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Official Pathways
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={OFFICIAL_LINKS.fluencyCoachingForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Certified Fluency Coaching <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.connectCircleForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Connect Circle Registration <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.mindNutrientsForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Mind Nutrients Peer Network <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.blueprintSyndicateForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Blueprint Syndicate Pitch Deck <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.weirdoTheatreForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  Weirdo Theatre Collective <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Institutional / Partner Contact */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Partner & Volunteer
            </h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Colleges, sponsors, and NGO core committee volunteers can reach our desk directly.
            </p>
            <Button
              href={OFFICIAL_LINKS.partnershipWhatsApp}
              variant="secondary"
              size="sm"
              leftIcon={<MessageCircle className="h-4 w-4 text-emerald-400" />}
              className="w-full"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>© 2026 InteractUp Community. Created for students and builders.</p>
          <p className="font-mono-num">
            InteractUp · Kinetic Ecosystem Atlas
          </p>
        </div>
      </div>
    </footer>
  );
}
