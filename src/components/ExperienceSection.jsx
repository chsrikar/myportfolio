import React, { useState } from 'react';

const EXP_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'internship', label: 'Internships' },
  { id: 'leadership', label: 'Leadership' },
];

export function ExperienceSection({ experiences, onOpenExperience }) {
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all' ? experiences : experiences.filter((exp) => exp.kind === filter);

  const internshipCount = experiences.filter((e) => e.kind === 'internship').length;
  const leadershipCount = experiences.filter((e) => e.kind === 'leadership').length;

  return (
    <section id="experience" className="px-4 sm:px-8 lg:px-10 py-10 lg:py-14 border-t-[1.5px] border-ink/15">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/65">
            &#9733; RESEARCH, ENGINEERING &amp; LEADERSHIP
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-ink mt-1 mb-0">
            Experience Timeline
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {EXP_FILTERS.map((f) => {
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
            0{internshipCount} INTERNSHIPS &bull; 0{leadershipCount} LEADERSHIP
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((exp) => (
          <article
            key={exp.id}
            className="panel-fade bg-cream-light rounded-[20px] border-[1.5px] border-ink overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="bg-gold border-b-[1.5px] border-ink px-5 py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink">
                  {exp.period}
                </span>
                <span className="text-ink text-sm">&#9733;</span>
              </div>

              <div className="p-5 sm:p-6 space-y-3">
                <div>
                  <p className="font-mono text-[11px] font-bold text-ink/65 uppercase m-0">{exp.org}</p>
                  <h3 className="font-display font-extrabold text-xl leading-tight text-ink mt-0.5 mb-0">
                    {exp.role}
                  </h3>
                </div>
                <p className="text-[13px] leading-relaxed text-ink/80 m-0">{exp.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.badges.map((b) => (
                    <span
                      key={b.label}
                      className={
                        b.dark
                          ? 'px-2.5 py-0.5 rounded-full bg-ink text-gold font-mono text-[10.5px] font-bold'
                          : 'px-2.5 py-0.5 rounded-full border border-ink bg-cream font-mono text-[10.5px] font-semibold'
                      }
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 pt-2">
              <button
                type="button"
                onClick={() => onOpenExperience(exp)}
                className="w-full py-2.5 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream font-display font-bold text-xs tracking-[0.06em] uppercase transition-colors"
              >
                VIEW FULL DETAILS &rarr;
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
