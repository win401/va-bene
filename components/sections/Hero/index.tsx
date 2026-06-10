'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const illustrationRef = useRef<SVGSVGElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      /* Illustration circle draw */
      if (illustrationRef.current) {
        const paths = illustrationRef.current.querySelectorAll('path, circle, ellipse, line, polyline');
        gsap.set(paths, { strokeDasharray: '1000', strokeDashoffset: '1000', opacity: 1 });
        tl.to(paths, {
          strokeDashoffset: 0,
          duration: 2,
          stagger: 0.15,
          ease: 'power2.inOut',
        }, 0.2);
      }

      /* Title split reveal */
      if (titleRef.current) {
        const split = new SplitText(titleRef.current, { type: 'chars' });
        gsap.set(split.chars, { yPercent: 120, opacity: 0 });
        tl.to(split.chars, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.03,
        }, 0.4);
      }

      /* Sub title */
      if (subRef.current) {
        gsap.set(subRef.current, { yPercent: 40, opacity: 0 });
        tl.to(subRef.current, { yPercent: 0, opacity: 1, duration: 0.8 }, 0.9);
      }

      /* Tagline */
      if (taglineRef.current) {
        const split = new SplitText(taglineRef.current, { type: 'words' });
        gsap.set(split.words, { yPercent: 100, opacity: 0 });
        tl.to(split.words, {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
        }, 1.1);
      }

      /* Meta info */
      if (metaRef.current) {
        gsap.set(metaRef.current, { opacity: 0 });
        tl.to(metaRef.current, { opacity: 1, duration: 0.8 }, 1.4);
      }

      /* Scroll indicator */
      if (scrollRef.current) {
        gsap.set(scrollRef.current, { opacity: 0, y: 10 });
        tl.to(scrollRef.current, { opacity: 1, y: 0, duration: 0.6 }, 1.7);
        gsap.to(scrollRef.current.querySelector('.scroll-line'), {
          scaleY: 0.3,
          transformOrigin: 'top',
          repeat: -1,
          yoyo: true,
          duration: 1,
          ease: 'power1.inOut',
          delay: 2.2,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #F5ECD7 0%, #EAD9BC 100%)' }}
    >
      {/* Noise texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 pt-6 md:px-12 md:pt-8">
        <div className="font-serif text-sm tracking-[0.2em] text-espresso uppercase opacity-60">
          Haenggung-dong, Suwon
        </div>
        <div className="flex gap-6 text-xs tracking-[0.15em] uppercase opacity-60">
          <a href="#menu" className="hover:opacity-100 transition-opacity">Menu</a>
          <a href="#about" className="hover:opacity-100 transition-opacity">Story</a>
          <a href="#contact" className="hover:opacity-100 transition-opacity">Visit</a>
        </div>
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-16 md:px-12">

        {/* Illustration placeholder (replace with actual SVG) */}
        <div className="mb-8 md:mb-12">
          <svg
            ref={illustrationRef}
            viewBox="0 0 200 200"
            width="160"
            height="160"
            className="md:w-48 md:h-48"
            fill="none"
            stroke="#C0392B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Pizza illustration placeholder */}
            <circle cx="100" cy="100" r="72" />
            <circle cx="100" cy="100" r="62" />
            {/* Slices */}
            <line x1="100" y1="38" x2="100" y2="162" />
            <line x1="38" y1="100" x2="162" y2="100" />
            <line x1="51" y1="51" x2="149" y2="149" />
            <line x1="149" y1="51" x2="51" y2="149" />
            {/* Toppings */}
            <circle cx="78" cy="78" r="5" />
            <circle cx="122" cy="78" r="5" />
            <circle cx="78" cy="122" r="5" />
            <circle cx="122" cy="122" r="5" />
            <circle cx="100" cy="68" r="4" />
            <circle cx="100" cy="132" r="4" />
            <circle cx="68" cy="100" r="4" />
            <circle cx="132" cy="100" r="4" />
            {/* Decorative cactus */}
            <line x1="170" y1="160" x2="170" y2="130" stroke="#4A7C59" />
            <line x1="170" y1="145" x2="180" y2="138" stroke="#4A7C59" />
            <line x1="170" y1="145" x2="160" y2="138" stroke="#4A7C59" />
            <ellipse cx="170" cy="127" rx="5" ry="7" stroke="#4A7C59" />
          </svg>
        </div>

        {/* Brand name */}
        <div className="overflow-hidden text-center">
          <h1
            ref={titleRef}
            className="font-serif text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-[-0.01em] text-espresso"
            style={{ color: '#3B1F14' }}
          >
            Va Bene
          </h1>
        </div>

        {/* Trattoria */}
        <div className="overflow-hidden mt-1">
          <p
            ref={subRef}
            className="font-serif text-[clamp(0.7rem,2.5vw,1rem)] tracking-[0.55em] uppercase"
            style={{ color: '#C0392B' }}
          >
            Trattoria
          </p>
        </div>

        {/* Divider */}
        <div className="my-6 md:my-8 h-px w-16 md:w-24" style={{ background: '#3B1F14', opacity: 0.2 }} />

        {/* Tagline */}
        <div className="overflow-hidden text-center">
          <p
            ref={taglineRef}
            className="font-serif italic text-[clamp(1.1rem,3.5vw,1.8rem)] leading-snug"
            style={{ color: '#3B1F14', opacity: 0.75 }}
          >
            Let the food speak
          </p>
        </div>

        {/* Meta */}
        <div ref={metaRef} className="mt-10 md:mt-14 flex flex-col items-center gap-3 md:flex-row md:gap-8">
          <MetaItem label="Location" value="수원 행궁동" />
          <MetaDot />
          <MetaItem label="Open" value="Tue – Sun  12:00 – 22:00" />
          <MetaDot />
          <MetaItem label="Cuisine" value="Italian Trattoria" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="relative z-10 flex flex-col items-center pb-8 gap-2">
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: '#3B1F14', opacity: 0.4 }}>
          Scroll
        </span>
        <div
          className="scroll-line w-px h-10 origin-top"
          style={{ background: '#3B1F14', opacity: 0.3 }}
        />
      </div>

      {/* Decorative corner text */}
      <div
        className="absolute bottom-8 right-6 md:right-12 font-serif italic text-xs opacity-30 hidden md:block"
        style={{ color: '#3B1F14' }}
      >
        Est. 2024 · Suwon
      </div>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-[9px] tracking-[0.25em] uppercase mb-1" style={{ color: '#3B1F14', opacity: 0.4 }}>
        {label}
      </div>
      <div className="font-serif text-sm" style={{ color: '#3B1F14', opacity: 0.7 }}>
        {value}
      </div>
    </div>
  );
}

function MetaDot() {
  return (
    <div
      className="hidden md:block w-1 h-1 rounded-full opacity-20"
      style={{ background: '#3B1F14' }}
    />
  );
}
