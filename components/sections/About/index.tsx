'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageTrackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      /* Heading reveal */
      if (headingRef.current) {
        const split = new SplitText(headingRef.current, { type: 'lines' });
        gsap.set(split.lines, { yPercent: 100, opacity: 0 });
        gsap.to(split.lines, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          },
        });
      }

      /* Body text fade */
      if (bodyRef.current) {
        const paras = bodyRef.current.querySelectorAll('p');
        gsap.set(paras, { opacity: 0, y: 24 });
        gsap.to(paras, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bodyRef.current,
            start: 'top 80%',
          },
        });
      }

      /* Image track parallax */
      if (imageTrackRef.current) {
        gsap.to(imageTrackRef.current, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      /* Accent line draw */
      if (accentRef.current) {
        gsap.set(accentRef.current, { scaleX: 0, transformOrigin: 'left' });
        gsap.to(accentRef.current, {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: accentRef.current,
            start: 'top 85%',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden py-24 md:py-36"
      style={{ background: '#3B1F14' }}
    >
      {/* Top wave divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16" fill="#F5ECD7">
          <path d="M0,0 C360,60 1080,60 1440,0 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24 items-center">

          {/* Left — text */}
          <div>
            {/* Label */}
            <p className="mb-6 text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C0392B' }}>
              Our Story
            </p>

            {/* Heading */}
            <div className="overflow-hidden mb-8">
              <h2
                ref={headingRef}
                className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] font-light"
                style={{ color: '#F5ECD7' }}
              >
                Va Bene는<br />이탈리아어로<br />&ldquo;잘 된다&rdquo;는 뜻
              </h2>
            </div>

            {/* Accent line */}
            <div
              ref={accentRef}
              className="h-px w-16 mb-8"
              style={{ background: '#C0392B' }}
            />

            {/* Body */}
            <div ref={bodyRef} className="flex flex-col gap-5">
              <p
                className="font-serif text-[clamp(1rem,1.8vw,1.15rem)] leading-relaxed font-light"
                style={{ color: '#EAD9BC', opacity: 0.85 }}
              >
                수원 행궁동, 한옥마을 골목 안에 자리한 Va Bene Trattoria.
                이탈리아 가정식의 따뜻함을 그대로 담은 공간입니다.
              </p>
              <p
                className="font-serif text-[clamp(1rem,1.8vw,1.15rem)] leading-relaxed font-light"
                style={{ color: '#EAD9BC', opacity: 0.85 }}
              >
                매일 직접 반죽하는 도우, 제철 재료로 만드는 소스.
                화려함보다 정직함을 택합니다.
              </p>
              <p
                className="font-serif italic text-[clamp(1rem,1.8vw,1.15rem)] leading-relaxed"
                style={{ color: '#C0392B', opacity: 0.9 }}
              >
                &ldquo;Let the food speak.&rdquo;
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-10">
              <Stat number="2024" label="Founded" />
              <Stat number="직화" label="Wood-Fired" />
              <Stat number="행궁동" label="Location" />
            </div>
          </div>

          {/* Right — image mosaic */}
          <div ref={imageTrackRef} className="relative h-[420px] md:h-[560px]">
            {/* Main image placeholder */}
            <div
              className="absolute top-0 right-0 w-4/5 h-4/5 rounded-sm overflow-hidden"
              style={{ background: '#2A160D' }}
            >
              <ImagePlaceholder label="레스토랑 내부" />
            </div>
            {/* Accent image */}
            <div
              className="absolute bottom-0 left-0 w-1/2 h-2/5 rounded-sm overflow-hidden"
              style={{ background: '#1E0F08' }}
            >
              <ImagePlaceholder label="피자 클로즈업" />
            </div>
            {/* Decorative border */}
            <div
              className="absolute top-6 right-6 w-4/5 h-4/5 rounded-sm border pointer-events-none"
              style={{ borderColor: '#C0392B', opacity: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16" fill="#F5ECD7">
          <path d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-2xl md:text-3xl" style={{ color: '#F5ECD7' }}>{number}</div>
      <div className="text-[10px] tracking-[0.2em] uppercase mt-1" style={{ color: '#EAD9BC', opacity: 0.5 }}>{label}</div>
    </div>
  );
}

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <span className="text-xs tracking-widest uppercase opacity-30" style={{ color: '#F5ECD7' }}>{label}</span>
    </div>
  );
}
