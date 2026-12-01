import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Command, Copy } from 'lucide-react';
import { profile } from '../data/profile';
import ArchitectureCanvas from '../components/ArchitectureCanvas';

const PROOF_RAIL = [
  { metric: '100+', label: 'Active users across 4 shipped client platforms' },
  { metric: '24 apps', label: 'Modular Django/DRF multi-tenant SaaS core (Juno)' },
  { metric: '65.81% mIoU', label: 'First-author IEEE paper · EDL Spearman ρ = 0.506' },
  { metric: 'AWS + Docker', label: 'ECS, ECR, EC2, RDS, Lightsail, S3 & Cloudflare R2' },
];

export default function Hero({ onOpenProject, onOpenCommand }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="top" className="border-b border-line">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Columns: Editorial Pitch & Identity */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={profile.avatar}
                alt={profile.name}
                width={52}
                height={52}
                className="w-[52px] h-[52px] rounded-full object-cover object-center border border-line-strong"
              />
              <div>
                <p className="text-[15px] font-medium text-ink leading-snug">{profile.name}</p>
                <p className="font-mono text-[12px] text-ink-muted">
                  Full-Stack &amp; Backend Software Engineer · Bengaluru
                </p>
              </div>
            </div>

            <h1 className="font-serif text-[38px] sm:text-[48px] xl:text-[56px] leading-[1.06] tracking-[-0.025em] text-ink font-normal">
              Building <em className="italic text-accent">reliable backend systems</em>, multi-tenant
              platforms, and applied ML software.
            </h1>

            <div className="space-y-3.5 text-[15px] sm:text-[16px] leading-[1.68] text-ink-secondary max-w-[58ch]">
              <p>
                I&apos;m Rishi — a B.Tech CSE graduate (SRM IST, May 2026) building production
                systems in <span className="text-ink">Python (Django, FastAPI)</span>,{' '}
                <span className="text-ink">React</span>,{' '}
                <span className="text-ink">PostgreSQL</span>, and{' '}
                <span className="text-ink">AWS</span>. Right now I&apos;m engineering{' '}
                <button
                  type="button"
                  onClick={() => onOpenProject('juno')}
                  className="editorial-link font-medium"
                >
                  Juno
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onOpenProject('medq')}
                  className="editorial-link font-medium"
                >
                  MedQ
                </button>
                , while maintaining live client platforms used by 100+ people.
              </p>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 text-[13px]">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-ink text-canvas font-medium hover:opacity-90 transition-opacity"
              >
                Read Resume ↗
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-live" aria-hidden="true" />
                    <span className="text-ink">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-4">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-ink-secondary hover:text-ink"
                >
                  GitHub
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-ink-secondary hover:text-ink"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-live" aria-hidden="true" />
                {profile.availability}
              </span>
              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden lg:inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted hover:text-ink transition-colors"
              >
                <Command className="w-3 h-3" aria-hidden="true" />K quick palette
              </button>
            </div>
          </motion.div>

          {/* Right 6 Columns: Live Interactive Architecture Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <ArchitectureCanvas onOpenProject={onOpenProject} />
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Editorial Proof Rail */}
      <div className="border-t border-line">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-line">
            {PROOF_RAIL.map((item) => (
              <div
                key={item.metric}
                className="py-5 sm:py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 space-y-1"
              >
                <dt className="font-mono text-[15px] font-medium text-ink">{item.metric}</dt>
                <dd className="text-[12.5px] text-ink-muted leading-snug">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
