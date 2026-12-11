import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ROUTE_REGISTRY } from '@/data/routes';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { Badge, Button, InteractUpLogo } from '@/components/ui';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center">
              <InteractUpLogo variant="compact" subtitle="National Youth Ecosystem" />
            </div>
            <p className="max-w-sm text-sm text-[var(--ink-secondary)]">
              A registered national-level NGO empowering young people through leadership
              development, entrepreneurship, competitions, institutional collaborations,
              and community innovation.
            </p>
            <p className="font-mono-num text-xs font-medium text-[var(--accent-cyan)]">
              Connect. Innovate. Lead. Create Impact.
            </p>
            <Badge tone="emerald">100% Free Core Student Initiatives</Badge>
          </div>

          {/* Ecosystem Routes */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Platform Navigation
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
                  href={OFFICIAL_LINKS.linkedInBranding}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  LinkedIn Personal Branding <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Partnerships */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
              Contact & Desk
            </h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Colleges, sponsors, and volunteers can message the InteractUp desk directly on WhatsApp (+91 83838 48516).
            </p>
            <Button
              href={OFFICIAL_LINKS.partnershipWhatsApp}
              variant="secondary"
              size="sm"
              leftIcon={<MessageCircle className="h-4 w-4 text-[var(--accent-cyan)]" />}
              className="w-full"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>© 2026 InteractUp Community. Created for students and builders.</p>
          <p className="font-mono-num">
            Beyond Connections. Into Possibilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
