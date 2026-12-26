import { FormEvent, ReactNode, useState } from 'react';
import {
  ArrowDown,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '@/src/config/site';
import { KNOWN_LIMITATIONS, LISTENING_FOR } from '@/src/data/odoData';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';

interface BetaPageProps {
  navbar: ReactNode;
  onOpenDownload: () => void;
}

type FeedbackKind = 'Feedback' | 'Bug' | 'Idea' | 'Other';
const FEEDBACK_KINDS: FeedbackKind[] = ['Feedback', 'Bug', 'Idea', 'Other'];

type SubmitState = 'idle' | 'sending' | 'sent-remote' | 'draft-ready';

export function BetaPage({ navbar, onOpenDownload }: BetaPageProps) {
  const [kind, setKind] = useState<FeedbackKind>('Feedback');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copied, setCopied] = useState(false);

  const trimmedMessage = message.trim();
  const trimmedEmail = email.trim();
  const emailSubject = `[Odo Notes ${kind}] Beta note`;
  const formattedBody = [
    `Topic: ${kind}`,
    `Version: ${SITE_CONFIG.versionTag}`,
    trimmedEmail ? `Reply email: ${trimmedEmail}` : null,
    '',
    trimmedMessage,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${SITE_CONFIG.feedbackEmail}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const githubBase = SITE_CONFIG.githubIssuesUrl.replace(/\/+$/, '');
  const githubNewIssueHref = `${githubBase}/new?title=${encodeURIComponent(
    `[${kind}] ${trimmedMessage.slice(0, 60)}${trimmedMessage.length > 60 ? '...' : ''}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!trimmedMessage) {
      setError('Write a short note before sending.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please check your email address or leave it blank.');
      return;
    }
    setError(null);

    // Real background POST delivery when an endpoint is configured in site.ts
    if (SITE_CONFIG.feedbackFormEndpoint) {
      setSubmitState('sending');
      try {
        const res = await fetch(SITE_CONFIG.feedbackFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            kind,
            message: trimmedMessage,
            email: trimmedEmail || undefined,
            version: SITE_CONFIG.versionTag,
          }),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setSubmitState('sent-remote');
        return;
      } catch {
        setError(
          `Could not send right now. You can still send your note directly to ${SITE_CONFIG.feedbackEmail}.`
        );
        setSubmitState('draft-ready');
        return;
      }
    }

    // Immediate real delivery via pre-filled email app + GitHub/copy fallbacks
    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSubmitState('draft-ready');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`${emailSubject}\n\n${formattedBody}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted in some preview contexts
    }
  };

  const resetForm = () => {
    setMessage('');
    setEmail('');
    setKind('Feedback');
    setSubmitState('idle');
    setError(null);
    setCopied(false);
  };

  const scrollToFeedback = () => {
    const el = document.getElementById('feedback');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-cream pb-24">
      <AtmosphereStage tone="sage" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12]">
            Public beta · Free to try
          </div>
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 72px)' }}
          >
            Help shape what Odo{' '}
            <span className="font-serif italic font-normal text-[#2E935A]">becomes</span>.
          </h1>
          <p className="mx-auto max-w-[48ch] text-[16px] sm:text-[18px] leading-[1.6] text-foreground/72">
            Use Odo Notes for real writing on your computer today, and share what feels great or
            gets in the way.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center gap-3 bg-[#0B0F1A] dark:bg-white text-white dark:text-[#0B0F1A] rounded-full pl-6 pr-2 py-2 text-[14.5px] font-medium hover:opacity-92 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span>Download for desktop</span>
              <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 inline-flex items-center justify-center">
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
            <button
              type="button"
              onClick={scrollToFeedback}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[14.5px] font-medium text-foreground/80 hover:text-foreground transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Share feedback</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </AtmosphereStage>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-20 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { title: '1. Download', body: 'Choose Mac, Windows, or Linux. No account or password required.' },
            { title: '2. Write naturally', body: 'Try a template, jot down daily notes, and export your writing anytime.' },
            { title: '3. Tell us what you think', body: 'Every note you send helps us make Odo calmer, simpler, and more useful.' },
          ].map((step) => (
            <div key={step.title} className="rounded-2xl border border-border bg-card p-7 space-y-2">
              <h2 className="text-[18px] font-medium text-foreground">{step.title}</h2>
              <p className="text-[15px] leading-[1.65] text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>

        <section id="limitations" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 rounded-3xl border border-border bg-sidebar p-7 sm:p-9 space-y-4">
            <h2 className="text-[22px] font-medium tracking-tight text-foreground">
              Good to know before you start
            </h2>
            <ul className="space-y-2.5 text-[15px] leading-[1.65] text-foreground/85 list-disc pl-5">
              {KNOWN_LIMITATIONS.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-border bg-card p-7 sm:p-9 space-y-4">
            <h2 className="text-[22px] font-medium tracking-tight text-foreground">
              What we&apos;d love to hear about
            </h2>
            <ul className="space-y-3 pt-1">
              {LISTENING_FOR.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.6] text-foreground/85">
                  <Check className="w-4 h-4 text-[#2E935A] shrink-0 mt-1" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="feedback" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <h2 className="text-[30px] font-medium tracking-[-0.025em] text-foreground">
                Send us a{' '}
                <span className="font-serif italic font-normal">note</span>
              </h2>
              <p className="text-[15.5px] text-muted-foreground">
                Messages go directly to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.feedbackEmail}`}
                  className="text-foreground underline underline-offset-4 hover:text-[#426DF5] transition-colors"
                >
                  {SITE_CONFIG.feedbackEmail}
                </a>{' '}
                — or you can post bugs and ideas straight on GitHub.
              </p>
            </div>

            {submitState === 'sent-remote' ? (
              <div className="rounded-3xl border border-border bg-card p-8 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[17px] font-medium text-foreground">
                  <span className="w-6 h-6 rounded-full bg-[#426DF5] text-white inline-flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>Received. Thank you.</span>
                </div>
                <p className="text-[15px] leading-[1.65] text-muted-foreground">
                  Your {kind.toLowerCase()} has been delivered to {SITE_CONFIG.feedbackEmail}. We
                  read every message personally.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-full border border-border bg-background text-[13.5px] font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : submitState === 'draft-ready' ? (
              <div className="rounded-3xl border border-border bg-card p-7 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2.5 text-[17px] font-semibold text-foreground">
                    <span className="w-6 h-6 rounded-full bg-[#2E935A] text-white inline-flex items-center justify-center">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <span>Your note is ready to send</span>
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                    If your email app didn&apos;t open automatically, send it using any option
                    below so it reaches <span className="text-foreground">{SITE_CONFIG.feedbackEmail}</span>.
                  </p>
                </div>

                {error && (
                  <p role="alert" className="text-[13.5px] text-destructive">
                    {error}
                  </p>
                )}

                <div className="rounded-2xl border border-border bg-muted/40 p-4 text-[13.5px] leading-[1.6] text-foreground/85 whitespace-pre-wrap break-words">
                  {trimmedMessage}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#426DF5] hover:bg-[#355CE0] text-white text-[13.5px] font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in email app</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-background hover:bg-muted text-[13.5px] font-medium text-foreground transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2E935A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={githubNewIssueHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-background hover:bg-muted text-[13.5px] font-medium text-foreground transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Post on GitHub</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-border">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-[13px] text-muted-foreground hover:text-foreground underline underline-offset-4 cursor-pointer"
                  >
                    Write another note
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-border bg-card p-7 sm:p-9 space-y-5"
              >
                <div className="space-y-2">
                  <label className="block text-[13.5px] font-medium text-foreground">
                    What is this about?
                  </label>
                  <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Message topic">
                    {FEEDBACK_KINDS.map((item) => {
                      const active = kind === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setKind(item)}
                          className={`px-4 py-1.5 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-selection border-[#426DF5]/50 text-[var(--odo-accent)]'
                              : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-muted/60'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="beta-message" className="block text-[13.5px] font-medium text-foreground">
                    Your message
                  </label>
                  <textarea
                    id="beta-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Tell us what you liked, what felt confusing, or what you'd like to see next."
                    className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-[14.5px] text-foreground placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="beta-email" className="block text-[13.5px] font-medium text-foreground">
                    Email <span className="font-normal text-muted-foreground">(optional, if you&apos;d like a reply)</span>
                  </label>
                  <input
                    id="beta-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-[14.5px] text-foreground placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13.5px] text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'sending'}
                  className="inline-flex items-center gap-3 bg-[#0B0F1A] dark:bg-white text-white dark:text-[#0B0F1A] rounded-full pl-6 pr-2 py-2 text-[14px] font-medium hover:opacity-92 disabled:opacity-60 transition-opacity cursor-pointer"
                >
                  <span>{submitState === 'sending' ? 'Sending...' : 'Send message'}</span>
                  <span className="w-6 h-6 rounded-full bg-white/15 dark:bg-black/10 inline-flex items-center justify-center">
                    {submitState === 'sending' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-[19px] font-medium text-foreground">Other ways to reach us</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.feedbackEmail}`}
                className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 hover:border-[#426DF5]/40 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium text-foreground">Email</div>
                    <div className="text-[13px] text-muted-foreground truncate">
                      {SITE_CONFIG.feedbackEmail}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              </a>

              <a
                href={SITE_CONFIG.githubIssuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 hover:border-[#426DF5]/40 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium text-foreground">Report an issue</div>
                    <div className="text-[13px] text-muted-foreground truncate">
                      GitHub Issues page
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
