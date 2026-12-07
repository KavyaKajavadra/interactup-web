import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Sparkles } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import {
  LINKEDIN_ACCOMPLISHMENT_OPTIONS,
  type LinkedInAccomplishmentId,
} from '@/data/initiatives';
import type { StreakTier } from '@/types';
import { Badge, Button, Card, Input, Select } from '@/components/ui';

interface LinkedInPostBuilderProps {
  currentTier: StreakTier;
}

const DEFAULT_WIN =
  'I finally conquered my stage fear and spoke for 30 seconds straight without hesitating!';

export function LinkedInPostBuilder({ currentTier }: LinkedInPostBuilderProps) {
  const [accomplishment, setAccomplishment] = useState<LinkedInAccomplishmentId>('fluency');
  const [winSentence, setWinSentence] = useState(DEFAULT_WIN);
  const [copied, setCopied] = useState(false);

  const generatedPost = useMemo(() => {
    const selected =
      LINKEDIN_ACCOMPLISHMENT_OPTIONS.find((opt) => opt.id === accomplishment) ??
      LINKEDIN_ACCOMPLISHMENT_OPTIONS[0];
    const cleanWin = winSentence.trim() || DEFAULT_WIN;
    return selected.buildPost(cleanWin, currentTier);
  }, [accomplishment, winSentence, currentTier]);

  async function handleCopyPost() {
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via temporary textarea if Clipboard API is restricted
      const el = document.createElement('textarea');
      el.value = generatedPost;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Controls */}
      <Card padding="lg" className="space-y-5 lg:col-span-5">
        <div className="space-y-2">
          <Badge tone="indigo">
            <Sparkles className="h-3 w-3" /> Viral LinkedIn Portfolio Builder
          </Badge>
          <h3 className="text-xl font-bold">Turn Milestones into Proof-of-Work</h3>
          <p className="text-sm text-[var(--ink-secondary)]">
            Convert your fluency sessions, Streak Ladder tier ({currentTier}), or casing wins into
            a crisp LinkedIn update with one click.
          </p>
        </div>

        <Select
          label="Select Your Accomplishment"
          name="linkedin-accomplishment"
          value={accomplishment}
          onChange={(e) => setAccomplishment(e.target.value as LinkedInAccomplishmentId)}
          options={LINKEDIN_ACCOMPLISHMENT_OPTIONS.map((opt) => ({
            value: opt.id,
            label: opt.label,
          }))}
        />

        <Input
          label="Describe Your Win in 1 Sentence"
          name="linkedin-win-sentence"
          value={winSentence}
          onChange={(e) => setWinSentence(e.target.value)}
          placeholder={DEFAULT_WIN}
          helperText="Keep it specific—what anxiety did you break or what case did you solve?"
        />

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <Button
            variant={copied ? 'emerald' : 'primary'}
            size="md"
            leftIcon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            onClick={handleCopyPost}
            className="flex-1"
          >
            {copied ? 'Copied Post to Clipboard!' : 'Copy Post Content'}
          </Button>
          <Button
            href={OFFICIAL_LINKS.linkedInBranding}
            variant="outline"
            size="md"
            rightIcon={<ArrowUpRight className="h-4 w-4" />}
          >
            Branding Program
          </Button>
        </div>
      </Card>

      {/* Right Live Preview */}
      <Card tone="muted" padding="lg" className="space-y-4 lg:col-span-7">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-primary)] font-mono-num text-sm font-bold text-white">
              IB
            </span>
            <div>
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                InteractUp Student Builder
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Upskilling in Soft Skills & Impromptu Debating · {currentTier}
              </p>
            </div>
          </div>
          <Badge tone="neutral">Live Preview</Badge>
        </div>

        <pre className="whitespace-pre-wrap font-[var(--font-sans)] text-sm leading-relaxed text-[var(--ink-primary)]">
          {generatedPost}
        </pre>
      </Card>
    </div>
  );
}
