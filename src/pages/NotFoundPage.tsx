import { ArrowLeft, Compass } from 'lucide-react';
import { Button, Card } from '@/components/ui';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <Card padding="lg" className="space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
          <Compass className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <p className="font-mono-num text-xs font-semibold text-[var(--ink-muted)] uppercase">
            404 · Route Not Found
          </p>
          <h1 className="text-2xl font-bold">This node isn&rsquo;t on the Atlas</h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            Return to the Ecosystem Home or press <kbd className="rounded border border-[var(--border-strong)] px-1.5 py-0.5 font-mono-num text-xs">⌘K</kbd> to jump directly to any InteractUp hub.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <Button to="/" variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Go to Home
          </Button>
          <Button to="/opportunities" variant="outline">
            Opportunity Hub
          </Button>
        </div>
      </Card>
    </section>
  );
}
