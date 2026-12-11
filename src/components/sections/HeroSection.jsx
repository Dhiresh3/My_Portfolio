import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import HeroCanvas3D from '../three/HeroCanvas3D';
import MagneticButton from '../ui/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import TypedText from '../ui/TypedText';

/**
 * Hero Section merging DevFolio's asymmetric split layout with a live interactive 3D R3F centerpiece.
 */
export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[80vh] lg:pt-32 lg:pb-20"
    >
      {/* Parallax atmospheric cyan glow layers */}
      <div
        aria-hidden="true"
        data-parallax="-0.15"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-parallax="0.12"
        className="pointer-events-none absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-sky-300/30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column (DevFolio Hero Content structure) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="glass-card mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 sm:px-4 sm:py-1.5">
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[10px] sm:text-xs font-medium text-slate-700">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <p className="mb-2 flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-800">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-cyan-600" />
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-[1.06] tracking-tight text-[#0F172A] lg:text-6xl">
              {PERSONAL_INFO.fullName}
            </h1>

            <div className="mt-3 sm:mt-4 min-h-[1.75rem] sm:min-h-[2.25rem]">
              <TypedText strings={PERSONAL_INFO.typedRoles} />
            </div>

            <p className="mt-3 sm:mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-700 lg:text-lg">
              {PERSONAL_INFO.degree} undergraduate at{' '}
              <span className="font-semibold text-[#0F172A]">
                {PERSONAL_INFO.institution}
              </span>
              . Focused on scalable full-stack web architecture, website development,
              and embedded IoT robotics.
            </p>

            {/* Primary Magnetic CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton
                href="#projects"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <span className="text-sm sm:text-base">Explore Project Demos</span>
                <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span className="text-sm sm:text-base">Contact Me</span>
              </MagneticButton>
            </div>

            {/* Social Quick Bar */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-slate-500">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[10px] sm:text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <GithubIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[10px] sm:text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <LinkedinIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="glass-card inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[10px] sm:text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-900"
              >
                <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">{PERSONAL_INFO.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive 3D Centerpiece Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <HeroCanvas3D />

            {/* Floating recruiter-friendly telemetry glass badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card-strong pointer-events-none absolute top-2 left-1 sm:top-4 sm:left-2 hidden sm:block rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5"
            >
              <p className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-cyan-800">
                Core Stack
              </p>
              <p className="mt-0.5 font-mono text-[10px] sm:text-xs font-semibold text-[#0F172A]">
                Python · Java · C · JS · React
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card-strong pointer-events-none absolute right-1 bottom-12 sm:right-2 sm:bottom-16 hidden sm:block rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5"
            >
              <p className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-cyan-800">
                Verified Build Tracks
              </p>
              <p className="mt-0.5 font-mono text-[10px] sm:text-xs font-semibold text-[#0F172A]">
                AI Systems · 3D Web · IoT Robotics
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
