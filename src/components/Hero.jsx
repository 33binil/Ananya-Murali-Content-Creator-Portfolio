import { Instagram, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteContent } from '../data/content';
import ImagePlaceholder from './ImagePlaceholder';

const socialIconMap = {
  instagram: Instagram,
  linkedin: Linkedin,
  email: Mail,
};

export default function Hero() {
  const { role, headline, tagline, cutoutPhoto, socials } = siteContent.hero;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] w-full flex-col bg-[#ECDC9E] text-[#46578C] overflow-hidden"
    >
      <div className="flex w-full flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8 pt-6 pb-0 sm:pt-10 sm:pb-12">
        {/* Top-left role kicker */}
        <p className="relative z-20 max-w-[70%] sm:max-w-none text-sm sm:text-xl md:text-2xl font-extrabold uppercase tracking-[0.06em] text-[#5A6EA8]">
          {role}
        </p>

        {/* Center composition: Giant wall-to-wall PORTFOLIO typography in Gondens */}
        <div className="relative my-4 sm:my-0 flex flex-1 flex-col items-center justify-center">
          <h1
            className="font-hero relative z-0 w-full whitespace-nowrap text-center font-normal uppercase leading-[0.88] tracking-[0.01em] text-[#5A6EA8] select-none"
            style={{ fontSize: 'clamp(5.2rem, 21vw, 24rem)' }}
          >
            {headline}
          </h1>
        </div>

        {/* Bottom bar: tagline left, outlined circular social icons right */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 sm:pb-0">
          <p className="max-w-xs sm:max-w-sm md:max-w-md text-sm sm:text-base font-semibold leading-relaxed text-[#46578C]">
            {tagline}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            {socials.map((item) => {
              const Icon = socialIconMap[item.id] || Mail;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#46578C] bg-[#ECDC9E]/75 text-[#46578C] transition-colors duration-150 hover:bg-[#5A6EA8] hover:border-[#5A6EA8] hover:text-[#ECDC9E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46578C]"
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile bottom-anchored cutout portrait touching the Hero bottom edge */}
        <div className="pointer-events-none relative z-10 mt-2 flex justify-center sm:hidden">
          <div className="h-[340px] w-[265px]">
            <ImagePlaceholder
              src={cutoutPhoto.src}
              alt={cutoutPhoto.alt}
              label={cutoutPhoto.placeholderLabel}
              shape="arch"
              transparent
              flushBottom
              className={`h-full w-full ${
                cutoutPhoto.src ? '' : 'opacity-[0.92]'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Desktop cutout portrait anchored flush to the very bottom of the Hero section */}
      <div className="pointer-events-none hidden sm:flex absolute bottom-0 right-[10%] md:right-[12%] lg:right-[13%] z-10 items-end justify-center">
        <div className="h-[78vh] min-h-[480px] max-h-[820px] w-auto aspect-[3/4]">
          <ImagePlaceholder
            src={cutoutPhoto.src}
            alt={cutoutPhoto.alt}
            label={cutoutPhoto.placeholderLabel}
            shape="arch"
            transparent
            flushBottom
            className={`h-full w-full ${
              cutoutPhoto.src ? '' : 'opacity-[0.92]'
            }`}
          />
        </div>
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 text-[#46578C]/85 hover:text-[#5A6EA8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46578C]"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.24em]">
          Scroll
        </span>
        <span className="relative block w-px h-10 bg-[#46578C]/30 overflow-hidden">
          <motion.span
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: ['-100%', '100%'] }}
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            className="absolute top-0 left-0 w-full h-1/2 bg-[#5A6EA8]"
          />
        </span>
      </a>
    </section>
  );
}
