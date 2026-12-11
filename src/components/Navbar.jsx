import React, { useState } from 'react';

const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'project', label: 'PROJECT', href: '#recent-projects' },
  { id: 'certificates', label: 'CERTIFICATES', href: '#certificates' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Navbar({ brand, activeNav, onSelectNav }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    onSelectNav(id);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-30 w-full">
      <div className="flex items-start justify-between px-4 sm:px-8 lg:px-10">
        {/* Left Cream Wing: Brand Mark */}
        <div className="pt-4 sm:pt-5 pb-2 flex items-center shrink-0">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="font-display font-extrabold text-[20px] sm:text-[22px] tracking-[-0.03em] text-ink hover:opacity-75 transition-opacity"
          >
            {brand}
          </a>
        </div>

        {/* Center Inverted Black Notch Taskbar */}
        <div className="hidden md:flex items-start relative shrink-0">
          {/* Left Concave Fillet (26x26 matches 26px bottom corner radius) */}
          <svg
            className="w-[26px] h-[26px] -mr-[1px] shrink-0 block"
            viewBox="0 0 26 26"
            aria-hidden="true"
          >
            <path d="M0,0 L26,0 L26,26 C26,11.64 14.36,0 0,0 Z" fill="#080808" />
          </svg>

          <nav
            aria-label="Primary Navigation"
            style={{ backgroundColor: '#080808' }}
            className="taskbar-notch px-6 lg:px-10 flex items-center gap-5 lg:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  style={{ color: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.72)' }}
                  className="relative py-1 text-[11.5px] font-bold tracking-[0.07em] uppercase transition-colors hover:!text-white"
                >
                  {link.label}
                  <span
                    style={{
                      backgroundColor: '#E3CE83',
                      transform: isCurrent ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                    className="absolute left-0 right-0 -bottom-[6px] h-[2.5px] rounded-full transition-transform duration-200 origin-center"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Concave Fillet (26x26 matches 26px bottom corner radius) */}
          <svg
            className="w-[26px] h-[26px] -ml-[1px] shrink-0 block"
            viewBox="0 0 26 26"
            aria-hidden="true"
          >
            <path d="M26,0 L0,0 L0,26 C0,11.64 11.64,0 26,0 Z" fill="#080808" />
          </svg>
        </div>

        {/* Right Cream Wing: Resume Pill + Mobile Hamburger */}
        <div className="pt-3.5 sm:pt-4 pb-2 flex items-center gap-2.5 shrink-0">
          <a
            href="/resume/myresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-1.5 rounded-full bg-cream-light hover:bg-gold text-ink text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase border-[1.5px] border-ink transition-colors inline-flex items-center"
          >
            RESUME
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{ backgroundColor: '#080808' }}
            className="md:hidden p-2 rounded-full text-cream border-[1.5px] border-ink"
            aria-label="Toggle Navigation"
            aria-expanded={mobileOpen}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{ backgroundColor: '#080808' }}
          className="md:hidden mx-4 mt-2 rounded-[20px] text-white p-4 border-[1.5px] border-ink"
        >
          <div className="flex flex-col gap-2 text-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`py-2 text-xs font-bold tracking-[0.08em] uppercase ${
                  activeNav === link.id ? 'text-gold' : 'text-white/85 hover:text-gold'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
