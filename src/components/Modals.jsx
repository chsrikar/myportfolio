import React, { useEffect, useState } from 'react';

export function ExpModal({ exp, onClose, onDiscuss }) {
  useEffect(() => {
    if (!exp) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [exp, onClose]);

  if (!exp) return null;

  return (
    <div
      id="exp-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-cream rounded-[22px] border-[1.5px] border-ink max-w-xl w-full overflow-hidden">
        <div className="bg-gold border-b-[1.5px] border-ink px-6 py-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase text-ink">{exp.period}</span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-ink/65 m-0">{exp.org}</p>
            <h3 className="font-display font-extrabold text-2xl text-ink leading-tight mt-0.5 mb-0">{exp.role}</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {exp.metrics.map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-full bg-ink text-gold font-mono text-[10.5px] font-bold">
                {m}
              </span>
            ))}
          </div>

          <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink">
            <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block mb-2">
              KEY CONTRIBUTIONS &amp; OUTCOMES
            </span>
            <ul className="list-disc pl-4 space-y-2 text-xs leading-relaxed text-ink/90 m-0">
              {exp.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-cream hover:bg-cream-light text-xs font-bold uppercase"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscuss();
              }}
              className="px-5 py-2 rounded-full border-[1.5px] border-ink bg-ink text-cream hover:bg-gold hover:text-ink text-xs font-bold uppercase transition-colors"
            >
              Discuss Work &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ open, profile, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      id="resume-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-cream rounded-[22px] border-[1.5px] border-ink max-w-4xl w-full h-[88vh] overflow-hidden flex flex-col">
        <div className="bg-gold border-b-[1.5px] border-ink px-6 py-4 flex items-center justify-between shrink-0 no-print">
          <span className="font-mono text-xs font-bold uppercase text-ink">&#9733; CURRICULUM VITAE — MYRESUME.PDF</span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 p-3 sm:p-4 bg-cream-light flex flex-col gap-2 min-h-0">
          <iframe
            src="/resume/myresume.pdf#view=FitH"
            title="Chinthapenta Srikar Resume PDF"
            className="w-full flex-1 min-h-0 rounded-[12px] border-[1.5px] border-ink bg-white"
          />
          <p className="m-0 text-center font-mono text-[10.5px] text-ink/70">
            Having trouble viewing inline?{' '}
            <a
              href="/resume/myresume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-ink underline"
            >
              Open myresume.pdf in a new tab &nearr;
            </a>
          </p>
        </div>

        <div className="px-6 py-4 bg-cream border-t-[1.5px] border-ink flex flex-wrap justify-end gap-2.5 shrink-0 no-print">
          <button
            type="button"
            onClick={copyEmail}
            className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-cream-light hover:bg-gold text-xs font-bold uppercase transition-colors"
          >
            {copied ? 'COPIED \u2605' : 'Copy Email'}
          </button>
          <a
            href="/resume/myresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-cream-light hover:bg-gold text-xs font-bold uppercase transition-colors inline-flex items-center"
          >
            Open Tab &nearr;
          </a>
          <a
            href="/resume/myresume.pdf"
            download="Chinthapenta_Srikar_Resume.pdf"
            className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-gold hover:bg-ink hover:text-cream text-xs font-bold uppercase transition-colors inline-flex items-center"
          >
            Download PDF
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-ink text-cream text-xs font-bold uppercase"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ open, email, onClose }) {
  const [submittedName, setSubmittedName] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(formState.name.trim() || 'there');
    setFormState({ name: '', email: '', message: '' });
  };

  const handleClose = () => {
    setSubmittedName('');
    onClose();
  };

  return (
    <div
      id="contact-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-cream rounded-[22px] border-[1.5px] border-ink max-w-md w-full overflow-hidden">
        <div className="bg-ink text-cream px-6 py-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase text-gold">&#9733; CONNECT WITH SRIKAR</span>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-transparent text-cream border border-cream/40 hover:bg-gold hover:text-ink flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {!submittedName ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label htmlFor="c-name" className="block font-mono text-[11px] font-bold uppercase text-ink mb-1">
                Your Name
              </label>
              <input
                id="c-name"
                type="text"
                required
                placeholder="e.g., Dr. Ananya Rao"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-cream-light border-[1.5px] border-ink text-sm focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="block font-mono text-[11px] font-bold uppercase text-ink mb-1">
                Email
              </label>
              <input
                id="c-email"
                type="email"
                required
                placeholder="ananya@researchlab.ai"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-cream-light border-[1.5px] border-ink text-sm focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="c-msg" className="block font-mono text-[11px] font-bold uppercase text-ink mb-1">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={3}
                required
                placeholder="Share details about research collaborations, internships, or LLM systems..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-cream-light border-[1.5px] border-ink text-sm focus:outline-none focus:bg-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-full bg-transparent border-[1.5px] border-ink text-xs font-bold uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full border-[1.5px] border-ink bg-gold hover:bg-ink hover:text-cream text-xs font-bold uppercase transition-colors"
              >
                Send Message &rarr;
              </button>
            </div>
          </form>
        ) : (
          <div className="p-7 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold border-[1.5px] border-ink mx-auto flex items-center justify-center font-bold text-lg">
              &#9733;
            </div>
            <h4 className="font-display font-extrabold text-xl text-ink m-0">Message Sent!</h4>
            <p className="text-xs text-ink/80 leading-relaxed m-0">
              Thank you, <strong>{submittedName}</strong>. Your note has been logged—feel free to also reach out directly at{' '}
              <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 px-5 py-2 rounded-full bg-ink text-cream text-xs font-bold uppercase"
            >
              Return to Portfolio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CertModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      id="cert-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-cream rounded-[22px] border-[1.5px] border-ink max-w-xl w-full overflow-hidden">
        <div className="bg-gold border-b-[1.5px] border-ink px-6 py-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase text-ink">
            &#9733; VERIFIED CERTIFICATE &bull; {cert.issuer}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="rounded-[16px] border-[1.5px] border-ink bg-cream-light p-4 flex flex-col gap-4">
            {cert.image ? (
              <div className="space-y-3">
                <img
                  src={cert.image}
                  alt={`${cert.issuer} — ${cert.title}`}
                  className="w-full max-h-72 object-contain rounded-[10px] border-[1.5px] border-ink bg-cream block"
                />
                {Array.isArray(cert.extraImages) &&
                  cert.extraImages.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${cert.issuer} — credential attachment ${i + 2}`}
                      className="w-full max-h-72 object-contain rounded-[10px] border-[1.5px] border-ink bg-cream block"
                    />
                  ))}
              </div>
            ) : (
              <div className="w-full h-44 rounded-[12px] border-[1.5px] border-dashed border-ink/60 bg-cream flex flex-col items-center justify-center p-4 text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gold border-[1.5px] border-ink flex items-center justify-center text-ink text-base font-bold">
                  &#9733;
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Certificate Screenshot Placeholder
                </span>
                <span className="font-mono text-[10.5px] text-ink/70">
                  Save screenshot to <strong>{cert.placeholderFile}</strong> and set{' '}
                  <code>image</code> in <code>portfolioData.js</code>
                </span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-ink text-gold font-mono text-[10px] font-bold uppercase">
                  {cert.categoryLabel}
                </span>
                {cert.credentialId && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold border border-ink font-mono text-[10px] font-bold text-ink">
                    ID: {cert.credentialId}
                  </span>
                )}
              </div>
              <h3 className="font-display font-extrabold text-xl text-ink leading-tight m-0">{cert.title}</h3>
              <p className="font-mono text-[11px] font-bold text-ink/70 m-0">
                {cert.issuer} &bull; Issued to {cert.recipient} &bull; {cert.date}
              </p>
              <p className="text-xs text-ink/80 leading-relaxed m-0 pt-1">{cert.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {cert.skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full border border-ink bg-cream-light font-mono text-[10.5px] font-bold">
                {s}
              </span>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full border-[1.5px] border-ink bg-ink text-cream hover:bg-gold hover:text-ink text-xs font-bold uppercase transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose, onDiscuss }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      id="project-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[4px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-cream rounded-[22px] border-[1.5px] border-ink max-w-2xl w-full my-auto overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-gold border-b-[1.5px] border-ink px-6 py-4 flex items-center justify-between shrink-0">
          <span className="font-mono text-xs font-bold uppercase text-ink">
            &#9733; {project.categoryLabel} &bull; {project.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-ink/65 m-0">{project.subtitle}</p>
            <h3 className="font-display font-extrabold text-2xl text-ink leading-tight mt-0.5 mb-0">
              {project.title}
            </h3>
          </div>

          <p className="text-xs sm:text-[13px] leading-relaxed text-ink/85 m-0">{project.summary}</p>

          <div className="flex flex-wrap gap-2">
            {project.metrics.map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-full bg-ink text-gold font-mono text-[10.5px] font-bold">
                {m}
              </span>
            ))}
            {project.stack.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-full border border-ink bg-cream-light font-mono text-[10.5px] font-bold">
                {s}
              </span>
            ))}
          </div>

          <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink">
            <span className="font-mono text-[10px] font-bold uppercase text-ink/60 block mb-2">
              ARCHITECTURE &amp; KEY HIGHLIGHTS
            </span>
            <ul className="list-disc pl-4 space-y-2 text-xs leading-relaxed text-ink/90 m-0">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          {project.notes && (
            <div className="p-3.5 rounded-[12px] bg-gold/45 border-[1.5px] border-ink text-xs leading-relaxed text-ink">
              <strong className="font-mono text-[10px] uppercase block mb-0.5">Scope &amp; Guardrails</strong>
              {project.notes}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-2.5 pt-1">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-cream-light hover:bg-gold text-xs font-bold uppercase transition-colors"
            >
              View Repo &nearr;
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscuss();
              }}
              className="px-5 py-2 rounded-full border-[1.5px] border-ink bg-ink text-cream hover:bg-gold hover:text-ink text-xs font-bold uppercase transition-colors"
            >
              Discuss Project &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
