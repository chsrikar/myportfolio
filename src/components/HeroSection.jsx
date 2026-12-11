import React, { useState } from 'react';

function SpotlightVisual({ kind }) {
  if (kind === 'llm') {
    return (
      <svg viewBox="0 0 260 135" className="w-full h-32" aria-hidden="true">
        <rect x="24" y="18" width="64" height="98" rx="12" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
        <text x="56" y="62" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="9" fontWeight="700">
          50M
        </text>
        <text x="56" y="76" textAnchor="middle" fill="#5A5346" fontFamily="JetBrains Mono" fontSize="8">
          CORPUS
        </text>
        <line x1="88" y1="67" x2="112" y2="67" stroke="#111111" strokeWidth="2" className="flow-line" />
        <circle cx="144" cy="67" r="32" fill="#E3CE83" stroke="#111111" strokeWidth="1.5" />
        <text x="144" y="64" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
          8K
        </text>
        <text x="144" y="77" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="7.5" fontWeight="700">
          TOKENIZER
        </text>
        <line x1="176" y1="67" x2="196" y2="67" stroke="#111111" strokeWidth="2" className="flow-line" />
        <rect x="196" y="34" width="44" height="66" rx="10" fill="#111111" />
        <text x="218" y="71" textAnchor="middle" fill="#E3CE83" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
          GQA
        </text>
      </svg>
    );
  }

  if (kind === 'pinn') {
    return (
      <svg viewBox="0 0 260 135" className="w-full h-32" aria-hidden="true">
        <rect x="20" y="16" width="220" height="102" rx="14" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
        <path d="M 32 70 Q 62 24, 92 70 T 152 70 T 212 70" fill="none" stroke="#C65D3B" strokeWidth="2.5" />
        <path d="M 32 70 Q 62 108, 92 70 T 152 70 T 212 70" fill="none" stroke="#3C7A75" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="92" cy="70" r="5" fill="#111111" />
        <circle cx="152" cy="70" r="5" fill="#E3CE83" stroke="#111111" strokeWidth="1.5" />
        <rect x="148" y="24" width="80" height="20" rx="10" fill="#111111" />
        <text x="188" y="37" textAnchor="middle" fill="#E3CE83" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700">
          ADAM/L-BFGS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 135" className="w-full h-32" aria-hidden="true">
      <rect x="24" y="20" width="212" height="96" rx="14" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
      <rect x="44" y="72" width="36" height="32" rx="6" fill="#E3CE83" stroke="#111111" strokeWidth="1.5" />
      <text x="62" y="92" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
        -30%
      </text>
      <rect x="112" y="54" width="36" height="50" rx="6" fill="#3C7A75" stroke="#111111" strokeWidth="1.5" />
      <text x="130" y="84" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
        -25%
      </text>
      <rect x="180" y="36" width="36" height="68" rx="6" fill="#111111" />
      <text x="198" y="74" textAnchor="middle" fill="#E3CE83" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
        +25%
      </text>
    </svg>
  );
}

export function HeroSection({
  profile,
  slides,
  onScrollToRecentProject,
  onOpenProjectById,
  onOpenContact,
}) {
  const [heroVisualMode, setHeroVisualMode] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const slide = slides[slideIdx];
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % slides.length);

  return (
    <section id="home" className="px-4 sm:px-8 lg:px-10 pt-5 sm:pt-7 pb-12 lg:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
        {/* LEFT COLUMN (7 cols): Eyebrow + Headline + Circular Stamp + Chamfered Visual Card */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="relative pt-1">
            <p className="font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.12em] uppercase text-ink/70 mb-2.5">
              {profile.eyebrow}
            </p>
            <h1 className="m-0 font-display font-extrabold text-[#0D0D0D] tracking-[-0.035em] leading-[0.95] text-[clamp(2.75rem,5.3vw,5.1rem)]">
              Efficient
              <br />
              AI Systems &amp;
              <br />
              LLM Research!
            </h1>

            {/* Circular Portrait + Rotating Stamp Badge */}
            <button
              type="button"
              onClick={onScrollToRecentProject}
              title="View my recent projects"
              aria-label="View my recent projects"
              className="group mt-5 sm:mt-0 sm:absolute sm:right-1 lg:right-3 sm:-bottom-6 w-[148px] h-[148px] sm:w-[160px] sm:h-[160px] flex items-center justify-center bg-transparent focus:outline-none cursor-pointer"
            >
              <svg className="w-full h-full animate-spin-slow" viewBox="0 0 160 160" aria-hidden="true">
                <defs>
                  <path id="stampCirclePath" d="M 80, 80 m -60, 0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0" />
                </defs>
                <text fill="#111111" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700" letterSpacing="1.35">
                  <textPath href="#stampCirclePath" startOffset="0%">
                    RECENT PROJECTS &bull; AI &amp; LLM SYSTEMS &bull; CLICK TO VIEW &bull;
                  </textPath>
                </text>
              </svg>

              <span
                style={{ backgroundColor: '#E3CE83' }}
                className="absolute w-[96px] h-[96px] rounded-full border-[2px] border-ink overflow-hidden shadow-[3px_3px_0_#111111] group-hover:scale-105 transition-transform flex items-start justify-center"
              >
                <img
                  src="/assets/srikar-portrait.png"
                  alt="Chinthapenta Srikar"
                  className="w-full h-full object-cover object-top scale-125 origin-top"
                />
              </span>
            </button>
          </div>

          {/* Bottom-Left Wide Cut-Corner Visual Card */}
          <div className="relative mt-2 sm:mt-6 w-full">
            <div className="relative w-full min-h-[252px] sm:min-h-[272px] bg-[#1F1D1B] rounded-[18px] chamfer-bl overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#E3CE83 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />

              <div className="relative z-10 p-5 pr-20 sm:pr-24 h-full flex flex-col justify-between">
                {heroVisualMode === 0 ? (
                  <div key="mode-nas" className="panel-fade flex flex-col justify-between h-full gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ backgroundColor: '#E3CE83' }}
                          className="w-2 h-2 rounded-full"
                        />
                        <span className="font-mono text-[10.5px] font-bold tracking-wider uppercase text-cream">
                          PROJECT ALPHA &bull; SELF-HOSTED NAS SERVER
                        </span>
                      </div>
                      <span
                        style={{ backgroundColor: '#E3CE83', color: '#111111' }}
                        className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold"
                      >
                        SAMBA + SSH + DDNS
                      </span>
                    </div>

                    <svg viewBox="0 0 510 132" className="w-full h-auto max-h-[140px]" role="img" aria-label="Project Alpha Self-Hosted NAS Architecture">
                      <line x1="92" y1="66" x2="112" y2="66" stroke="#E3CE83" strokeWidth="2" className="flow-line" />
                      <line x1="194" y1="66" x2="214" y2="66" stroke="#E3CE83" strokeWidth="2" className="flow-line" />
                      <line x1="296" y1="66" x2="316" y2="66" stroke="#E3CE83" strokeWidth="2" className="flow-line" />
                      <line x1="398" y1="66" x2="418" y2="66" stroke="#E3CE83" strokeWidth="2" className="flow-line" />

                      <rect x="8" y="38" width="84" height="56" rx="10" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
                      <text x="50" y="61" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        UBUNTU /
                      </text>
                      <text x="50" y="76" textAnchor="middle" fill="#5A5346" fontFamily="JetBrains Mono" fontSize="7.5">
                        RPi OS Lite
                      </text>

                      <rect x="112" y="38" width="82" height="56" rx="10" fill="#E3CE83" stroke="#111111" strokeWidth="1.5" />
                      <text x="153" y="61" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        SAMBA
                      </text>
                      <text x="153" y="76" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="7.5">
                        SMB Share
                      </text>

                      <rect x="214" y="38" width="82" height="56" rx="10" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
                      <text x="255" y="61" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        OPENSSH
                      </text>
                      <text x="255" y="76" textAnchor="middle" fill="#5A5346" fontFamily="JetBrains Mono" fontSize="7.5">
                        Remote CLI
                      </text>

                      <rect x="316" y="38" width="82" height="56" rx="10" fill="#3C7A75" stroke="#111111" strokeWidth="1.5" />
                      <text x="357" y="61" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        VLC / KODI
                      </text>
                      <text x="357" y="76" textAnchor="middle" fill="#E3CE83" fontFamily="JetBrains Mono" fontSize="7.5">
                        LAN Stream
                      </text>

                      <rect x="418" y="38" width="84" height="56" rx="10" fill="#C65D3B" stroke="#111111" strokeWidth="1.5" />
                      <text x="460" y="61" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        DDNS + UPS
                      </text>
                      <text x="460" y="76" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="7.5">
                        Private Cloud
                      </text>
                    </svg>

                    <div className="pl-8 flex items-center justify-between text-[11px] font-mono text-cream/80">
                      <span>&gt; Gigabit LAN &bull; Zero monthly fees &bull; MIT</span>
                      <button
                        type="button"
                        onClick={() => onOpenProjectById('project-alpha')}
                        style={{ color: '#E3CE83' }}
                        className="bg-transparent hover:underline font-bold"
                      >
                        Open Details &rarr;
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key="mode-trueframe" className="panel-fade flex flex-col justify-between h-full gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ backgroundColor: '#E3CE83' }}
                          className="w-2 h-2 rounded-full"
                        />
                        <span className="font-mono text-[10.5px] font-bold tracking-wider uppercase text-cream">
                          TRUEFRAME &bull; FACE AUTHENTICITY PROTOTYPE
                        </span>
                      </div>
                      <span
                        style={{ backgroundColor: '#3C7A75', color: '#EFEBD6' }}
                        className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold"
                      >
                        PYTORCH + NEXT.JS
                      </span>
                    </div>

                    <svg viewBox="0 0 500 138" className="w-full h-auto max-h-[142px]" role="img" aria-label="TRUEFRAME Generator-Held-Out Workflow">
                      <line x1="112" y1="68" x2="136" y2="68" stroke="#E3CE83" strokeWidth="2" className="flow-line" />
                      <line x1="238" y1="68" x2="262" y2="68" stroke="#E3CE83" strokeWidth="2" className="flow-line" />
                      <line x1="358" y1="68" x2="380" y2="68" stroke="#E3CE83" strokeWidth="2" className="flow-line" />

                      <rect x="8" y="32" width="104" height="72" rx="10" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
                      <text x="60" y="57" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        SFHQ-T2I
                      </text>
                      <text x="60" y="72" textAnchor="middle" fill="#5A5346" fontFamily="JetBrains Mono" fontSize="7.5">
                        3+ Gen Families
                      </text>
                      <text x="60" y="87" textAnchor="middle" fill="#C65D3B" fontFamily="JetBrains Mono" fontSize="7.5" fontWeight="700">
                        Held-Out Split
                      </text>

                      <rect x="136" y="32" width="102" height="72" rx="10" fill="#E3CE83" stroke="#111111" strokeWidth="1.5" />
                      <text x="187" y="57" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        PYTORCH
                      </text>
                      <text x="187" y="72" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="7.5">
                        train.py + Eval
                      </text>
                      <text x="187" y="87" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="7.5" fontWeight="700">
                        Source Audit
                      </text>

                      <rect x="262" y="32" width="96" height="72" rx="10" fill="#3C7A75" stroke="#111111" strokeWidth="1.5" />
                      <text x="310" y="57" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        API + WEB
                      </text>
                      <text x="310" y="72" textAnchor="middle" fill="#E3CE83" fontFamily="JetBrains Mono" fontSize="7.5">
                        api_server.py
                      </text>
                      <text x="310" y="87" textAnchor="middle" fill="#EFEBD6" fontFamily="JetBrains Mono" fontSize="7.5">
                        Next.js UI
                      </text>

                      <rect x="380" y="20" width="112" height="96" rx="12" fill="#EFEBD6" stroke="#111111" strokeWidth="1.5" />
                      <text x="436" y="42" textAnchor="middle" fill="#111111" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
                        CLASSES
                      </text>
                      <text x="436" y="62" textAnchor="middle" fill="#3C7A75" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800">
                        GENUINE
                      </text>
                      <text x="436" y="76" textAnchor="middle" fill="#5A5346" fontFamily="JetBrains Mono" fontSize="8">
                        vs.
                      </text>
                      <text x="436" y="94" textAnchor="middle" fill="#C65D3B" fontFamily="Plus Jakarta Sans" fontSize="11.5" fontWeight="800">
                        AI_GENERATED
                      </text>
                    </svg>

                    <div className="pl-8 flex items-center justify-between text-[11px] font-mono text-cream/80">
                      <span>&gt; Colab T4 HEIC demo + source-only baseline check</span>
                      <button
                        type="button"
                        onClick={() => onOpenProjectById('trueframe')}
                        style={{ color: '#E3CE83' }}
                        className="bg-transparent hover:underline font-bold"
                      >
                        Open Details &rarr;
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Vertical Gold Pill Tab */}
              <button
                type="button"
                onClick={() => setHeroVisualMode((m) => (m === 0 ? 1 : 0))}
                style={{ backgroundColor: '#E3CE83', color: '#111111' }}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-[46px] py-3.5 rounded-full hover:opacity-90 border-[1.5px] border-ink flex flex-col items-center justify-center gap-1.5 transition-opacity"
                title="Switch Visual Showcase Mode (NAS / TRUEFRAME)"
              >
                <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="font-display font-extrabold text-[8.5px] leading-[1.15] tracking-[0.04em] uppercase text-ink text-center">
                  SWITCH
                  <br />
                  VIEW
                </span>
              </button>
            </div>

            <svg className="pointer-events-none absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 600 272" aria-hidden="true">
              <path
                d="M 18 1 L 582 1 Q 599 1 599 18 L 599 254 Q 599 271 582 271 L 46 271 L 1 226 L 1 18 Q 1 1 18 1 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Spotlight Card + Stepped Gold Profile Card */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          {/* Top-Right Tall Chamfered Feature Card */}
          <div className="relative w-full flex-1 min-h-[345px] sm:min-h-[380px]">
            <div className="relative w-full h-full bg-cream-light rounded-[18px] chamfer-tl overflow-hidden flex">
              <div
                onClick={nextSlide}
                className="flex-1 p-5 sm:p-6 pt-8 flex flex-col justify-between cursor-pointer select-none"
                title="Click to advance spotlight slide"
              >
                <div key={slide.num} className="panel-fade flex flex-col justify-between h-full gap-2.5">
                  <div className="pl-6">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-cream border border-ink font-mono text-[10px] font-bold text-ink">
                      {slide.tag}
                    </span>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink leading-tight mt-2">
                      {slide.title}
                    </h2>
                    <p className="font-mono text-[10.5px] font-semibold text-ink/65 mt-0.5">{slide.org}</p>
                  </div>

                  <div className="my-auto">
                    <SpotlightVisual kind={slide.kind} />
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-ink/80 leading-snug">{slide.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {slide.metrics.map((m) => (
                        <span key={m} className="px-2.5 py-1 rounded-full bg-ink text-cream font-mono text-[10px] font-bold tracking-wide">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Vertical Gold Strip */}
              <div className="w-[54px] sm:w-[60px] bg-gold border-l-[1.5px] border-ink flex flex-col items-center justify-between py-5 shrink-0">
                <div className="flex flex-col items-center gap-1.5 text-ink text-[18px] leading-none select-none">
                  <span>&#9733;</span>
                  <span>&#9733;</span>
                </div>

                <span className="font-mono text-[11px] font-bold text-ink tracking-tighter">{slide.num}</span>

                <button
                  type="button"
                  onClick={nextSlide}
                  className="group p-2 rounded-full bg-transparent hover:bg-cream/60 transition-colors focus:outline-none"
                  aria-label="Next Research Spotlight Slide"
                  title="Next Research Spotlight Slide"
                >
                  <svg
                    className="w-6 h-12 text-ink group-hover:-translate-y-1 transition-transform"
                    viewBox="0 0 24 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="44" x2="12" y2="6" />
                    <polyline points="5 13 12 6 19 13" />
                  </svg>
                </button>
              </div>
            </div>

            <svg className="pointer-events-none absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 420 380" aria-hidden="true">
              <path
                d="M 54 1 L 402 1 Q 419 1 419 18 L 419 362 Q 419 379 402 379 L 18 379 Q 1 379 1 362 L 1 54 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Bottom-Right Stepped-Notch Gold Profile Card */}
          <div className="relative w-full">
            <button
              type="button"
              onClick={onOpenContact}
              title="Quick Contact & Social Links"
              aria-label="Open Quick Contact & Social Links"
              className="absolute top-[2px] right-[12px] z-20 bg-ink hover:bg-terracotta px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cream" />
              <span className="w-1.5 h-1.5 rounded-full bg-cream" />
              <span className="w-1.5 h-1.5 rounded-full bg-cream" />
            </button>

            <div className="relative pt-6 pb-5 px-5 sm:px-6">
              <svg className="pointer-events-none absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 440 200" aria-hidden="true">
                <path
                  d="M 18 1 L 312 1 Q 326 1 334 14 L 340 24 Q 346 34 358 34 L 422 34 Q 439 34 439 51 L 439 182 Q 439 199 422 199 L 18 199 Q 1 199 1 182 L 1 18 Q 1 1 18 1 Z"
                  fill="#E3CE83"
                  stroke="#111111"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="relative z-10 space-y-2.5">
                <h2 className="font-display font-extrabold text-[13px] sm:text-[14px] tracking-[0.02em] uppercase text-ink pr-24">
                  PROFESSIONAL SUMMARY
                </h2>

                <p className="text-[12.5px] sm:text-[13px] leading-[1.48] text-[#26241E] font-medium">
                  {profile.summary}
                </p>

                <div className="pt-1.5 flex items-center justify-end gap-2">
                  <a
                    href="/resume/myresume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full border-[1.5px] border-ink bg-cream-light hover:bg-ink hover:text-cream text-ink font-display font-bold text-[11px] tracking-[0.05em] uppercase transition-colors inline-flex items-center"
                  >
                    OPEN RESUME
                  </a>
                  <a
                    href="/resume/myresume.pdf"
                    download="Chinthapenta_Srikar_Resume.pdf"
                    aria-label="Download Resume PDF"
                    title="Download Resume PDF"
                    className="w-8 h-8 rounded-full border-[1.5px] border-ink bg-cream-light hover:bg-ink hover:text-cream text-ink flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14m0 0l-5-5m5 5l5-5" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
