import React, { useState } from 'react';

const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'ml', label: 'ML/AI' },
  { id: 'data', label: 'Data' },
  { id: 'tools', label: 'Tools' },
  { id: 'languages', label: 'Languages' },
];

export function SkillsEducationSection({ education, leadershipTimeline, skills }) {
  const [activeCat, setActiveCat] = useState('all');

  const visibleSkills = activeCat === 'all' ? skills : skills.filter((s) => s.cat === activeCat);

  return (
    <section id="skills" className="px-4 sm:px-8 lg:px-10 py-10 lg:py-14 border-t-[1.5px] border-ink/15">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column (5 cols): Education + Leadership */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-cream-light rounded-[22px] border-[1.5px] border-ink p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b-[1.5px] border-ink/15 pb-3">
              <h2 className="font-display font-extrabold text-xl text-ink uppercase tracking-tight m-0">Education</h2>
              <span className="font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-ink text-gold">
                DUAL TRACK
              </span>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.school} className="p-3.5 rounded-[14px] bg-cream border-[1.5px] border-ink">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-extrabold text-sm text-ink m-0">{edu.school}</h3>
                    <span className="font-mono text-[10px] font-bold text-ink/70 shrink-0">{edu.timeline}</span>
                  </div>
                  <p className="text-xs font-medium text-ink/80 mt-1 mb-0">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gold rounded-[22px] border-[1.5px] border-ink p-5 sm:p-6 space-y-4 flex-1">
            <div className="flex items-center justify-between border-b-[1.5px] border-ink/20 pb-3">
              <h2 className="font-display font-extrabold text-xl text-ink uppercase tracking-tight m-0">
                Leadership &amp; Activities
              </h2>
              <span className="text-ink text-base">&#9733;</span>
            </div>

            {/* Structured Multi-Role Organization Timelines (IEDC VISAT & MULEARN VIT) */}
            <div className="space-y-3">
              {leadershipTimeline.map((group) => (
                <div key={group.id} className="p-3.5 rounded-[14px] bg-cream-light border-[1.5px] border-ink space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-extrabold text-sm text-ink m-0">{group.org}</h3>
                    <span className="font-mono text-[10px] font-bold text-ink/70">{group.meta}</span>
                  </div>

                  <div className="pl-2 space-y-2.5 border-l-2 border-ink/25 ml-1">
                    {group.roles.map((r) => (
                      <div key={r.title} className="relative pl-3">
                        <span
                          className={`absolute -left-[13px] top-1.5 w-2.5 h-2.5 rounded-full border border-ink ${
                            r.isPresent ? 'bg-terracotta' : 'bg-cream'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-xs font-extrabold text-ink">{r.title}</strong>
                          {r.isPresent && (
                            <span className="px-2 py-[1px] rounded-full bg-muted-teal text-cream font-mono text-[9px] font-bold uppercase">
                              Present
                            </span>
                          )}
                        </div>
                        <span className="block font-mono text-[10px] text-ink/70">{r.period}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[12.5px] leading-relaxed text-[#1F1D18] pt-1">
              <strong className="font-display uppercase text-[10.5px] tracking-wider block text-ink">
                Technical Contributions
              </strong>
              Webmaster, IEEE VISAT; organizer of technical events and workshops; presenter at college showcases and technical forums.
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Filterable Technical Skills */}
        <div className="lg:col-span-7 bg-cream-light rounded-[22px] border-[1.5px] border-ink p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-[1.5px] border-ink/15">
              <div>
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-ink/60">
                  &#9733; CAPABILITIES MATRIX
                </span>
                <h2 className="font-display font-extrabold text-2xl text-ink uppercase tracking-tight mt-0.5 mb-0">
                  Technical Skills
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4">
              {SKILL_FILTERS.map((f) => {
                const active = activeCat === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveCat(f.id)}
                    className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold uppercase transition-colors ${
                      active ? 'bg-ink text-cream' : 'bg-cream hover:bg-gold text-ink'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-6">
              {visibleSkills.map((s) => (
                <span
                  key={`${activeCat}-${s.name}`}
                  className="panel-fade px-4 py-2 rounded-full bg-cream border-[1.5px] border-ink text-xs sm:text-[13px] font-bold text-ink"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t-[1.5px] border-ink/15 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink/70">
            <span>Focus: Efficient AI Systems &amp; Practical LLM Deployment</span>
            <span className="font-bold text-ink">{skills.length} Verified Skills</span>
          </div>
        </div>
      </div>
    </section>
  );
}
