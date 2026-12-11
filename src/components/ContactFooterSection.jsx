import React, { useState } from 'react';

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="px-2.5 py-1 rounded-full bg-gold border border-ink font-mono text-[10px] font-bold uppercase hover:bg-ink hover:text-cream transition-colors shrink-0"
    >
      {copied ? 'COPIED \u2605' : 'Copy'}
    </button>
  );
}

export function ContactFooterSection({ profile, onOpenContact }) {
  return (
    <section id="contact" className="px-4 sm:px-8 lg:px-10 pt-8 pb-6 border-t-[1.5px] border-ink/15">
      <div className="bg-cream-light rounded-[22px] border-[1.5px] border-ink p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b-[1.5px] border-ink/15">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/65">
              &#9733; VISAKHAPATNAM, ANDHRA PRADESH
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-ink mt-1 mb-0">
              Let&apos;s collaborate on AI &amp; LLM Research
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="px-6 py-3 rounded-full bg-gold hover:bg-ink hover:text-cream border-[1.5px] border-ink font-display font-extrabold text-xs tracking-[0.06em] uppercase text-ink transition-colors self-start lg:self-auto shrink-0"
          >
            SEND A MESSAGE &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-6">
          <div className="p-3.5 rounded-[14px] bg-cream border-[1.5px] border-ink flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block">EMAIL</span>
              <a href={`mailto:${profile.email}`} className="text-xs font-bold text-ink truncate block hover:underline">
                {profile.email}
              </a>
            </div>
            <CopyButton value={profile.email} />
          </div>

          <div className="p-3.5 rounded-[14px] bg-cream border-[1.5px] border-ink flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block">PHONE</span>
              <a href={profile.phoneHref} className="text-xs font-bold text-ink truncate block hover:underline">
                {profile.phone}
              </a>
            </div>
            <CopyButton value={profile.phone} />
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-[14px] bg-cream hover:bg-gold border-[1.5px] border-ink flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block">GITHUB</span>
              <span className="text-xs font-bold text-ink truncate block">{profile.githubDisplay}</span>
            </div>
            <span className="font-mono text-xs font-bold">&nearr;</span>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-[14px] bg-cream hover:bg-gold border-[1.5px] border-ink flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block">LINKEDIN</span>
              <span className="text-xs font-bold text-ink truncate block">{profile.linkedinDisplay}</span>
            </div>
            <span className="font-mono text-xs font-bold">&nearr;</span>
          </a>
        </div>
      </div>

      {/* Bottom Inverted Black Notch Footer */}
      <footer className="flex flex-col md:flex-row items-center justify-between pt-6">
        <span className="text-xs font-mono font-semibold text-ink/70 pb-4 md:pb-3">
          &copy; 2026 {profile.fullName} &middot; AI/ML Student Researcher
        </span>

        <div className="flex items-end">
          <svg className="hidden md:block w-[22px] h-[22px] -mr-[1px] shrink-0" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M0,22 L22,22 L22,0 C22,12.15 12.15,22 0,22 Z" fill="#080808" />
          </svg>

          <div
            style={{ backgroundColor: '#080808' }}
            className="footer-notch text-cream px-7 py-3.5 flex items-center gap-6 text-[11px] font-bold tracking-[0.08em] uppercase"
          >
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              GITHUB
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              LINKEDIN
            </a>
            <a
              href="/resume/myresume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream hover:text-gold transition-colors uppercase"
            >
              RESUME
            </a>
          </div>

          <svg className="hidden md:block w-[22px] h-[22px] -ml-[1px] shrink-0" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M22,22 L0,22 L0,0 C0,12.15 9.85,22 22,22 Z" fill="#080808" />
          </svg>
        </div>
      </footer>
    </section>
  );
}
