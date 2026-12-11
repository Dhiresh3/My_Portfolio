import { JOURNEY_TIMELINE } from '../../data/portfolioData';
import TiltCard3D from '../ui/TiltCard3D';

/**
 * Alternating center-line experience & education timeline inspired by DevFolio's timeline architecture.
 */
export default function JourneySection() {
  return (
    <section id="journey" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Academic &amp; Technical Path</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Engineering &amp; Learning Journey
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified milestones across Computer Engineering coursework, practical software builds,
            cloud analytics, and robotics certifications.
          </p>
        </div>

        {/* Center-line timeline */}
        <div className="relative mt-10 sm:mt-14">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] bg-cyan-900/15 md:left-1/2 md:-translate-x-1/2"
          />
          {/* GSAP-animated active gradient spine */}
          <div
            aria-hidden="true"
            className="gsap-timeline-spine absolute top-0 bottom-0 left-4 w-[2px] origin-top bg-gradient-to-b from-cyan-500 via-sky-500 to-blue-600 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-10">
            {JOURNEY_TIMELINE.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={`${item.period}-${item.role}`}
                  className={`gsap-timeline-item relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline center node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 sm:top-6 left-4 z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-x-1/2 rounded-full border-[3px] border-cyan-600 bg-[#ECFEFF] shadow-[0_0_12px_rgba(6,182,212,0.55)] md:left-1/2"
                  />

                  <div
                    className={`pl-10 sm:pl-11 md:w-[46%] md:pl-0 ${
                      isLeft ? 'md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <TiltCard3D maxTilt={4} className="p-4 sm:p-5 md:p-6">
                      <span className="inline-block rounded-full border border-cyan-600/20 bg-cyan-500/10 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-cyan-900">
                        {item.period}
                      </span>

                      <h3 className="mt-2 sm:mt-3 font-display text-base sm:text-lg font-bold text-[#0F172A] sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-cyan-800">
                        {item.organization}
                      </p>
                      <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>

                      <div className="mt-3 sm:mt-4 flex flex-wrap gap-1 sm:gap-1.5">
                        {item.badges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-md border border-slate-900/10 bg-white/75 px-2 py-0.5 sm:px-2.5 sm:py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-slate-700"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </TiltCard3D>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
