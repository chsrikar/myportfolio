import React, { useEffect, useState } from 'react';
import {
  PROFILE,
  SPOTLIGHT_SLIDES,
  EXPERIENCES,
  PROJECTS,
  CERTIFICATES,
  EDUCATION,
  LEADERSHIP_TIMELINE,
  SKILLS_DATA,
} from './data/portfolioData.js';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { BenchmarkLabSection } from './components/BenchmarkLabSection.jsx';
import { ExperienceSection } from './components/ExperienceSection.jsx';
import { CertificatesSection } from './components/CertificatesSection.jsx';
import { SkillsEducationSection } from './components/SkillsEducationSection.jsx';
import { ContactFooterSection } from './components/ContactFooterSection.jsx';
import { ExpModal, ProjectModal, CertModal, ContactModal } from './components/Modals.jsx';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [selectedExp, setSelectedExp] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const scrollToRecentProject = () => {
    setActiveNav('project');
    document.getElementById('recent-projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const sectionIds = ['home', 'project', 'recent-projects', 'experience', 'certificates', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id === 'recent-projects' ? 'project' : entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenProjectById = (id) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <>
      <div
        id="main-canvas"
        className="relative w-full max-w-[1440px] mx-auto bg-cream rounded-[28px] overflow-hidden"
      >
        <Navbar
          brand={PROFILE.brand}
          activeNav={activeNav}
          onSelectNav={setActiveNav}
        />

        <HeroSection
          profile={PROFILE}
          slides={SPOTLIGHT_SLIDES}
          onScrollToRecentProject={scrollToRecentProject}
          onOpenProjectById={handleOpenProjectById}
          onOpenContact={() => setContactOpen(true)}
        />

        <BenchmarkLabSection
          projects={PROJECTS}
          onOpenProject={(proj) => setSelectedProject(proj)}
        />

        <ExperienceSection
          experiences={EXPERIENCES}
          onOpenExperience={(exp) => setSelectedExp(exp)}
        />

        <CertificatesSection
          certificates={CERTIFICATES}
          onOpenCert={(cert) => setSelectedCert(cert)}
        />

        <SkillsEducationSection
          education={EDUCATION}
          leadershipTimeline={LEADERSHIP_TIMELINE}
          skills={SKILLS_DATA}
        />

        <ContactFooterSection
          profile={PROFILE}
          onOpenContact={() => setContactOpen(true)}
        />
      </div>

      {/* Modals */}
      <ExpModal
        exp={selectedExp}
        onClose={() => setSelectedExp(null)}
        onDiscuss={() => setContactOpen(true)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscuss={() => setContactOpen(true)}
      />
      <CertModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
      <ContactModal
        open={contactOpen}
        email={PROFILE.email}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
