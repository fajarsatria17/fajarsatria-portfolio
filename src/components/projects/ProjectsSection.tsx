import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@hooks/useLanguage';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { projects } from '@data/projects';
import { filterPublished, sortByOrder } from '@utils/content';
import { SectionHeader, Card, Badge, ExternalLink, ProjectImage, ScrambleText } from '@components/ui';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const { t, localize } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const publishedProjects = sortByOrder(filterPublished(projects));

  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;

    if (!section || !wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(track.scrollWidth - wrapper.clientWidth, 0);
      if (getScrollAmount() <= 20) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top+=72',
          end: () => `+=${getScrollAmount() + 120}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        track,
        {
          x: () => -getScrollAmount(),
          ease: 'none',
        },
        0
      );

      if (progress) {
        tl.to(
          progress,
          {
            scaleX: 1,
            ease: 'none',
          },
          0
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion, publishedProjects.length]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-2">
        <SectionHeader
          eyebrow="05 / PORTFOLIO"
          title={t.sections.projectsTitle}
          subtitle={t.sections.projectsSubtitle}
        />

        {!prefersReducedMotion && (
          <div className="hidden lg:flex items-center gap-3 pb-10 text-xs font-mono text-text-tertiary uppercase tracking-widest shrink-0">
            <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Scroll to explore</span>
          </div>
        )}
      </div>

      {/* Horizontal Scroll Track on Desktop (>= 1024px), Responsive Grid on Mobile/Tablet */}
      <div ref={wrapperRef} className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:flex lg:flex-nowrap lg:gap-8 lg:w-max will-change-transform"
        >
          {publishedProjects.map((proj, index) => (
            <Card
              key={proj.id}
              glow
              className="flex flex-col justify-between group lg:w-[500px] xl:w-[540px] shrink-0"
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
                  <span className="hidden lg:inline-flex absolute top-3 left-3 px-2 py-0.5 rounded bg-bg-base/85 backdrop-blur-xs border border-accent/30 text-[10px] font-mono text-accent tracking-wider">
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
                    className="text-accent hover:underline flex items-center gap-1 font-semibold"
                  >
                    {t.projects.viewDetails} →
                  </a>
                  {proj.demoUrl && (
                    <ExternalLink href={proj.demoUrl} className="text-text-tertiary hover:text-accent">
                      {t.projects.liveDemo}
                    </ExternalLink>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Pinned Scroll Progress Bar (Desktop only) */}
      {!prefersReducedMotion && (
        <div className="hidden lg:block mt-8 w-full h-1 rounded-full bg-bg-surface/80 overflow-hidden border border-border/40">
          <div
            ref={progressRef}
            className="h-full w-full bg-gradient-to-r from-accent via-emerald-400 to-teal-500 origin-left scale-x-0"
          />
        </div>
      )}
    </section>
  );
};
