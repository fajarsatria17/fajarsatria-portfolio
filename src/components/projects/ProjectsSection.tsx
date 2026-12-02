import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '@hooks/useLanguage';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { projects } from '@data/projects';
import { filterPublished, sortByOrder } from '@utils/content';
import { SectionHeader, Card, Badge, ExternalLink, ProjectImage, ScrambleText } from '@components/ui';

export const ProjectsSection: React.FC = () => {
  const { t, localize } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const publishedProjects = sortByOrder(filterPublished(projects));

  useEffect(() => {
    if (prefersReducedMotion) return;

    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      // Seamless infinite marquee moving slowly to the left (-50% = exact width of first set)
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 36,
        ease: 'none',
        repeat: -1,
      });

      tweenRef.current = tween;

      return () => {
        tween.kill();
        tweenRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion, publishedProjects.length]);

  const handlePause = () => {
    setIsPaused(true);
    tweenRef.current?.pause();
  };

  const handleResume = () => {
    setIsPaused(false);
    tweenRef.current?.play();
  };

  const renderProjectCard = (
    proj: (typeof publishedProjects)[number],
    index: number,
    isDuplicate = false
  ) => (
    <Card
      key={isDuplicate ? `${proj.id}-dup` : proj.id}
      glow
      className="flex flex-col justify-between group md:w-[440px] lg:w-[480px] shrink-0"
    >
      <div>
        <div className="mb-4 relative">
          <ProjectImage
            src={proj.authenticScreenshotUrl}
            fallbackSrc={proj.fallbackIllustrationUrl || proj.thumbnailUrl}
            alt={`${proj.title} preview`}
            isAuthentic={proj.isAuthenticScreenshot}
            showBadge={true}
          />
          <span className="hidden md:inline-flex absolute top-3 left-3 px-2 py-0.5 rounded bg-bg-base/85 backdrop-blur-xs border border-accent/30 text-[10px] font-mono text-accent tracking-wider">
            0{index + 1} / 0{publishedProjects.length}
          </span>
        </div>
        <h3 className="font-display font-bold text-lg lg:text-xl text-text-primary mb-2 group-hover:text-accent transition-colors">
          <ScrambleText text={proj.title} trigger="both" speed={20} />
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed mb-4">
          {localize(proj.summary)}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {proj.technologies.slice(0, 4).map(tech => (
            <Badge key={tech} variant="accent">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-border/50">
          <a
            href={`/projects/${proj.slug}`}
            tabIndex={isDuplicate ? -1 : undefined}
            className="text-accent hover:underline flex items-center gap-1 font-semibold"
          >
            {t.projects.viewDetails} →
          </a>
          {proj.demoUrl && (
            <ExternalLink
              href={proj.demoUrl}
              className="text-text-tertiary hover:text-accent"
            >
              {t.projects.liveDemo}
            </ExternalLink>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <SectionHeader
          eyebrow="05 / PORTFOLIO"
          title={t.sections.projectsTitle}
          subtitle={t.sections.projectsSubtitle}
        />

        {!prefersReducedMotion && (
          <div className="hidden md:flex items-center gap-2.5 pb-10 text-xs font-mono text-text-tertiary uppercase tracking-widest shrink-0">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                isPaused ? 'bg-amber-400' : 'bg-accent animate-pulse'
              }`}
            />
            <span>{isPaused ? 'Paused' : 'Auto-scrolling · Hover to pause'}</span>
          </div>
        )}
      </div>

      {/* Mobile (< 768px) or Reduced Motion: Clean vertical grid */}
      <div className={`grid grid-cols-1 gap-6 ${prefersReducedMotion ? 'md:grid-cols-2' : 'md:hidden'}`}>
        {publishedProjects.map((proj, index) => renderProjectCard(proj, index, false))}
      </div>

      {/* Desktop & Tablet (>= 768px): Slow continuous auto-scrolling marquee */}
      {!prefersReducedMotion && (
        <div
          className="hidden md:block w-full overflow-hidden py-2"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onFocus={handlePause}
          onBlur={handleResume}
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
          }}
        >
          <div ref={trackRef} className="flex flex-nowrap w-max will-change-transform">
            <div className="flex flex-nowrap gap-6 lg:gap-8 pr-6 lg:pr-8">
              {publishedProjects.map((proj, index) => renderProjectCard(proj, index, false))}
            </div>
            <div className="flex flex-nowrap gap-6 lg:gap-8 pr-6 lg:pr-8" aria-hidden="true">
              {publishedProjects.map((proj, index) => renderProjectCard(proj, index, true))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
