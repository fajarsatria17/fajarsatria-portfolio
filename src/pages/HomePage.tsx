import React from 'react';
import { PageLayout } from '@components/layout';
import { SEOHead } from '@components/seo';
import { HeroSection } from '@components/hero';
import { AboutSection } from '@components/about';
import { SkillsSection } from '@components/skills';
import { ExperienceSection } from '@components/experience';
import { EducationSection } from '@components/education';
import { ProjectsSection } from '@components/projects';
import { ContactSection } from '@components/contact';

export const HomePage: React.FC = () => {
  return (
    <PageLayout>
      <SEOHead />

      {/* Hero Section (Phase 3: 3D Interactive & Content) */}
      <HeroSection />

      {/* About Section (Phase 4) */}
      <AboutSection />

      {/* Skills Section (Phase 4) */}
      <SkillsSection />

      {/* Experience Section (Phase 4) */}
      <ExperienceSection />

      {/* Education Section (Phase 4) */}
      <EducationSection />

      {/* Projects Section (GSAP ScrollTrigger Pinned Horizontal Showcase) */}
      <ProjectsSection />

      {/* Contact Section (Phase 6 Final Release) */}
      <ContactSection />
    </PageLayout>
  );
};
