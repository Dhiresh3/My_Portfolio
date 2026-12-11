import { Code2, Cpu, Bot, Layers } from 'lucide-react';
import { CAPABILITIES } from '../../data/portfolioData';
import TiltCard3D from '../ui/TiltCard3D';

const ICON_MAP = {
  Code2,
  Cpu,
  Bot,
  Layers,
};

/**
 * Engineering Capabilities section adapting DevFolio's 2x2 Service grid to Dhiresh's core strengths.
 */
export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">What I Build</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Engineering Capabilities
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Combining full-stack web engineering, applied AI/computer vision, and embedded robotics
            with clean modular design.
          </p>
        </div>

        <div className="gsap-stagger-grid mt-8 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-2">
          {CAPABILITIES.map((cap) => {
            const Icon = ICON_MAP[cap.icon] || Code2;
            return (
              <div key={cap.id} className="gsap-stagger-item">
                <TiltCard3D maxTilt={5} className="group h-full p-4 sm:p-6 md:p-7">
                  <div className="flex flex-col gap-3 sm:gap-5 sm:flex-row sm:items-start">
                    {/* DevFolio-inspired left icon frame with modern gradient hover transition */}
                    <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-600/20 bg-white/80 text-cyan-700 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-500 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-cyan-500/25">
                      <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                    </div>

                    <div className="flex-1">
                      <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-cyan-800">
                        {cap.subtitle}
                      </p>
                      <h3 className="mt-1 font-display text-base sm:text-xl font-bold text-[#0F172A]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {cap.description}
                      </p>

                      <div className="mt-3 sm:mt-4 flex flex-wrap gap-1 sm:gap-1.5">
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-cyan-800/15 bg-cyan-500/10 px-2 py-0.5 sm:px-2.5 sm:py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-cyan-950"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
