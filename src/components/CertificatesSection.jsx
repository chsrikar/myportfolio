import React, { useState } from 'react';

const CERT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'dev', label: 'Dev & Design' },
  { id: 'community', label: 'Workshops & IEEE' },
];

function CertificatePlaceholder({ cert }) {
  return (
    <div className="w-full aspect-[16/10] rounded-[12px] border-[1.5px] border-dashed border-ink/55 bg-cream flex flex-col items-center justify-center p-3 text-center gap-1.5 group-hover:border-ink transition-colors">
      <div className="w-8 h-8 rounded-full bg-gold border-[1.5px] border-ink flex items-center justify-center text-ink text-sm font-bold">
        &#9733;
      </div>
      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink">
        Screenshot Placeholder
      </span>
      <span className="font-mono text-[9px] text-ink/60 truncate max-w-full px-1">
        {cert.placeholderFile}
      </span>
    </div>
  );
}

export function CertificatesSection({ certificates, onOpenCert }) {
  const [filter, setFilter] = useState('all');

  const visibleCerts =
    filter === 'all' ? certificates : certificates.filter((c) => c.category === filter);

  return (
    <section
      id="certificates"
      className="px-4 sm:px-8 lg:px-10 py-10 lg:py-14 border-t-[1.5px] border-ink/15"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/65">
            &#9733; LICENSES &amp; CERTIFICATIONS
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-ink mt-1 mb-0">
            Certificates
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CERT_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold uppercase transition-colors ${
                  active ? 'bg-ink text-cream' : 'bg-cream hover:bg-gold text-ink'
                }`}
              >
                {f.label}
              </button>
            );
          })}
          <span className="font-mono text-xs font-bold px-3.5 py-1.5 rounded-full bg-gold border-[1.5px] border-ink">
            {String(certificates.length).padStart(2, '0')} CREDENTIALS
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCerts.map((cert) => (
          <article
            key={cert.id}
            className="panel-fade bg-cream-light rounded-[20px] border-[1.5px] border-ink overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Gold Header Strip */}
              <div className="bg-gold border-b-[1.5px] border-ink px-4.5 py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink truncate">
                  {cert.date}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-ink text-gold font-mono text-[9.5px] font-bold uppercase shrink-0">
                  {cert.categoryLabel}
                </span>
              </div>

              <div className="p-4.5 space-y-3">
                {/* Image or Placeholder Slot */}
                <button
                  type="button"
                  onClick={() => onOpenCert(cert)}
                  className="group w-full block bg-transparent p-0 text-left"
                  title="Inspect certificate details"
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.issuer} — ${cert.title}`}
                      className="w-full aspect-[16/10] object-contain bg-cream p-1 rounded-[12px] border-[1.5px] border-ink block"
                    />
                  ) : (
                    <CertificatePlaceholder cert={cert} />
                  )}
                </button>

                {/* Certificate Metadata */}
                <div className="space-y-1.5">
                  <p className="font-mono text-[10.5px] font-bold uppercase text-ink/65 m-0 truncate">
                    {cert.issuer}
                  </p>
                  <h3 className="font-display font-extrabold text-[17px] leading-snug text-ink m-0">
                    {cert.title}
                  </h3>
                  {cert.credentialId && (
                    <p className="font-mono text-[10px] font-semibold text-ink/70 m-0">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  <p className="text-[12px] leading-relaxed text-ink/80 m-0 pt-0.5">{cert.summary}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full border border-ink bg-cream font-mono text-[9.5px] font-semibold text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4.5 pb-4 pt-1 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold text-ink/60 truncate">
                {cert.recipient}
              </span>
              <button
                type="button"
                onClick={() => onOpenCert(cert)}
                className="px-3.5 py-1.5 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream font-display font-bold text-[10.5px] tracking-[0.06em] uppercase transition-colors shrink-0"
              >
                DETAILS &rarr;
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
