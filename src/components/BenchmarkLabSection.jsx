import React, { useState } from 'react';

const BENCH_TABS = [
  { id: 'speed', label: 'Decode Speedup (2,048 Tokens)' },
  { id: 'ppl', label: 'Perplexity (f16 vs Q4_0)' },
  { id: 'mean', label: 'Five-Task Mean' },
];

const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'agents', label: 'AI & Agents' },
  { id: 'research', label: 'Research & ML' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'systems', label: 'Systems & Infra' },
];

export function BenchmarkLabSection({ projects = [], onOpenProject }) {
  const [activeTab, setActiveTab] = useState('speed');
  const [speedMode, setSpeedMode] = useState('reproduced');
  const [pplMode, setPplMode] = useState('chunk20');
  const [projFilter, setProjFilter] = useState('all');

  const visibleProjects =
    projFilter === 'all' ? projects : projects.filter((p) => p.category === projFilter);

  const isRep = speedMode === 'reproduced';
  const denseVal = isRep ? 1.5 : 1.76;
  const smolVal = isRep ? 1.7 : 2.08;
  const densePct = Math.round((denseVal / 2.2) * 100);
  const smolPct = Math.round((smolVal / 2.2) * 100);

  const is20 = pplMode === 'chunk20';
  const f16 = is20 ? '9.18' : '6.61';
  const q4 = is20 ? '9.75' : '6.98';
  const inc = is20 ? '+6.2%' : '+5.5%';
  const pplNote = is20
    ? 'Exact match to paper f16/Q4_0 perplexities (9.18 / 9.75) on the first 20 of 292 chunks.'
    : 'Full 292-chunk evaluation: 6.61 (f16) vs 6.98 (Q4_0) — single-run, single-machine.';

  return (
    <section id="project" className="px-4 sm:px-8 lg:px-10 py-10 lg:py-14 border-t-[1.5px] border-ink/15">
      <div className="relative bg-cream-light rounded-[22px] border-[1.5px] border-ink overflow-hidden">
        {/* Gold Header Bar */}
        <div className="bg-gold border-b-[1.5px] border-ink px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-ink text-cream">
              RECENT PROJECT &bull; arXiv:2608.20210 &bull; commit 99232b4 (No Retraining)
            </span>
            <a
              href="https://github.com/chsrikar/daedalus-output-reproduce"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-cream hover:bg-ink hover:text-cream border-[1.5px] border-ink transition-colors"
            >
              GitHub Repo &nearr;
            </a>
          </div>
          <div className="bg-ink px-3.5 py-1.5 rounded-full flex items-center gap-1.5" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-cream" />
            <span className="w-1.5 h-1.5 rounded-full bg-cream" />
            <span className="w-1.5 h-1.5 rounded-full bg-cream" />
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Daedalus-150M — Selected CPU Reproduction
              </h2>
              <p className="text-xs sm:text-sm text-ink/75 mt-1 max-w-2xl">
                Independent single-machine CPU reproduction using released code &amp; weights (no retraining) on an Intel i3-1115G4 (2 threads).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {BENCH_TABS.map((tab) => {
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold uppercase transition-colors ${isCurrent ? 'bg-ink text-cream' : 'bg-cream hover:bg-gold text-ink'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-cream rounded-[18px] border-[1.5px] border-ink p-5 sm:p-6">
            {activeTab === 'speed' && (
              <div key="speed" className="panel-fade space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSpeedMode('reproduced')}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold transition-colors ${isRep ? 'bg-gold text-ink' : 'bg-cream-light text-ink/70 hover:bg-gold/50'
                        }`}
                    >
                      Intel i3-1115G4 (2 Threads — Reproduced)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpeedMode('paper')}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold transition-colors ${!isRep ? 'bg-gold text-ink' : 'bg-cream-light text-ink/70 hover:bg-gold/50'
                        }`}
                    >
                      Paper Reference (8 Threads)
                    </button>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-cream-light border border-ink">
                    Context: 2,048 Tokens
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-ink">vs. Random-Weight Dense Twin</span>
                      <span className="font-display font-extrabold text-2xl text-ink">{denseVal.toFixed(2)}x</span>
                    </div>
                    <div className="w-full h-4 rounded-full bg-cream border border-ink overflow-hidden">
                      <div className="h-full bg-gold transition-all duration-300" style={{ width: `${densePct}%` }} />
                    </div>
                    <p className="text-[11px] text-ink/70">Dense twin used for speed/size comparison only.</p>
                  </div>

                  <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-ink">vs. SmolLM2-135M</span>
                      <span className="font-display font-extrabold text-2xl text-terracotta">{smolVal.toFixed(2)}x</span>
                    </div>
                    <div className="w-full h-4 rounded-full bg-cream border border-ink overflow-hidden">
                      <div className="h-full bg-terracotta transition-all duration-300" style={{ width: `${smolPct}%` }} />
                    </div>
                    <p className="text-[11px] text-ink/70">Measured single-run, single-machine CPU decode speedup.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ppl' && (
              <div key="ppl" className="panel-fade space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPplMode('chunk20')}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold transition-colors ${is20 ? 'bg-gold text-ink' : 'bg-cream-light text-ink/70 hover:bg-gold/50'
                        }`}
                    >
                      First 20 of 292 Chunks
                    </button>
                    <button
                      type="button"
                      onClick={() => setPplMode('chunk292')}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold transition-colors ${!is20 ? 'bg-gold text-ink' : 'bg-cream-light text-ink/70 hover:bg-gold/50'
                        }`}
                    >
                      Full 292 Chunks
                    </button>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-muted-teal text-cream border border-ink">
                    &#9733; Q4_0 Sizes Matched
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink">
                    <span className="font-mono text-[10px] font-bold uppercase text-ink/60">f16 PERPLEXITY</span>
                    <div className="font-display font-extrabold text-3xl text-ink mt-1">{f16}</div>
                  </div>
                  <div className="p-4 rounded-[14px] bg-cream-light border-[1.5px] border-ink">
                    <span className="font-mono text-[10px] font-bold uppercase text-ink/60">Q4_0 PERPLEXITY</span>
                    <div className="font-display font-extrabold text-3xl text-ink mt-1">{q4}</div>
                  </div>
                  <div className="p-4 rounded-[14px] bg-gold border-[1.5px] border-ink">
                    <span className="font-mono text-[10px] font-bold uppercase text-ink/75">Q4_0 INCREASE</span>
                    <div className="font-display font-extrabold text-3xl text-ink mt-1">{inc}</div>
                  </div>
                </div>
                <p className="text-xs font-medium text-ink/80">{pplNote}</p>
              </div>
            )}

            {activeTab === 'mean' && (
              <div key="mean" className="panel-fade space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    Five-Task Evaluation Mean (Released Code &amp; Weights, No Retraining)
                  </span>
                  <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-gold border border-ink">
                    +0.04 Delta
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-[14px] bg-cream-light border-[1.5px] border-ink space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase text-ink/65">
                      REPRODUCED (COMMIT 99232b4)
                    </span>
                    <div className="font-display font-extrabold text-4xl text-ink">47.35</div>
                    <div className="w-full h-3.5 rounded-full bg-cream border border-ink overflow-hidden">
                      <div className="h-full bg-muted-teal" style={{ width: '94.7%' }} />
                    </div>
                  </div>
                  <div className="p-5 rounded-[14px] bg-cream-light border-[1.5px] border-ink space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase text-ink/65">REPORTED IN PAPER</span>
                    <div className="font-display font-extrabold text-4xl text-ink">47.31</div>
                    <div className="w-full h-3.5 rounded-full bg-cream border border-ink overflow-hidden">
                      <div className="h-full bg-gold" style={{ width: '94.6%' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Engineering & Research Builds Grid */}
      {projects.length > 0 && (
        <div id="recent-projects" className="mt-10 lg:mt-12 space-y-6 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/65">
                &#9733; AI SYSTEMS, RESEARCH &amp; HACKATHON BUILDS
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-ink mt-1 mb-0">
                Engineering &amp; Research Projects
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PROJECT_FILTERS.map((f) => {
                const active = projFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setProjFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-ink font-mono text-[11px] font-bold uppercase transition-colors ${active ? 'bg-ink text-cream' : 'bg-cream hover:bg-gold text-ink'
                      }`}
                  >
                    {f.label}
                  </button>
                );
              })}
              <span className="font-mono text-xs font-bold px-3.5 py-1.5 rounded-full bg-gold border-[1.5px] border-ink">
                0{projects.length} PROJECTS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((proj) => (
              <article
                key={proj.id}
                className="panel-fade bg-cream-light rounded-[20px] border-[1.5px] border-ink overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-gold border-b-[1.5px] border-ink px-5 py-2.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink truncate">
                      {proj.badge}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-ink text-gold font-mono text-[9.5px] font-bold uppercase shrink-0">
                      {proj.categoryLabel}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div>
                      <h4 className="font-display font-extrabold text-xl leading-tight text-ink m-0">
                        {proj.title}
                      </h4>
                      <p className="font-mono text-[11px] font-bold text-ink/65 mt-0.5 mb-0">
                        {proj.subtitle}
                      </p>
                    </div>

                    <p className="text-[13px] leading-relaxed text-ink/85 m-0">{proj.summary}</p>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {proj.metrics.map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-0.5 rounded-full bg-ink text-gold font-mono text-[10px] font-bold"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full border border-ink bg-cream font-mono text-[10px] font-semibold text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-1 flex items-center justify-between gap-3">
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] font-bold uppercase text-ink/75 hover:text-ink hover:underline"
                  >
                    GitHub &nearr;
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj)}
                    className="px-4 py-2 rounded-full border-[1.5px] border-ink bg-cream hover:bg-ink hover:text-cream font-display font-bold text-[11px] tracking-[0.06em] uppercase transition-colors"
                  >
                    VIEW ARCHITECTURE &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
