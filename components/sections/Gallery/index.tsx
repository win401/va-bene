'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
  { id: 1, label: '공간 · 인테리어', aspect: 'tall' },
  { id: 2, label: '마르게리타', aspect: 'wide' },
  { id: 3, label: '화덕', aspect: 'square' },
  { id: 4, label: '테이블 세팅', aspect: 'square' },
  { id: 5, label: '부라타', aspect: 'wide' },
  { id: 6, label: '야외 테라스', aspect: 'tall' },
] as const;

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      /* Stagger entrance for grid items */
      const items = sectionRef.current!.querySelectorAll('.gallery-item');
      gsap.set(items, { opacity: 0, y: 40 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Custom cursor follow */
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const move = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const handleEnter = (label: string) => {
    setCursorLabel(label);
    setCursorVisible(true);
    gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 });
  };

  const handleLeave = () => {
    setCursorVisible(false);
    gsap.to(cursorRef.current, { scale: 0.4, opacity: 0, duration: 0.3 });
  };

  return (
    <section ref={sectionRef} id="gallery" className="py-24 md:py-36 px-6 md:px-12 overflow-hidden" style={{ background: '#EAD9BC' }}>
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-50 flex items-center justify-center rounded-full"
        style={{
          width: 80, height: 80,
          background: '#3B1F14',
          transform: 'translate(-50%, -50%) scale(0.4)',
          opacity: 0,
          top: 0, left: 0,
        }}
      >
        <span className="text-[9px] tracking-[0.2em] uppercase text-center leading-tight" style={{ color: '#F5ECD7' }}>
          {cursorLabel}
        </span>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14">
          <p className="mb-3 text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C0392B' }}>
            Lo Spazio
          </p>
          <h2 className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-none" style={{ color: '#3B1F14' }}>
            Gallery
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {GALLERY_ITEMS.map((item) => (
            <GalleryItem
              key={item.id}
              label={item.label}
              aspect={item.aspect}
              onEnter={handleEnter}
              onLeave={handleLeave}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({
  label,
  aspect,
  onEnter,
  onLeave,
}: {
  label: string;
  aspect: 'tall' | 'wide' | 'square';
  onEnter: (label: string) => void;
  onLeave: () => void;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    onEnter(label);
    gsap.to(innerRef.current, { scale: 1.06, duration: 0.6, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    onLeave();
    gsap.to(innerRef.current, { scale: 1, duration: 0.6, ease: 'power2.out' });
  };

  const heightClass =
    aspect === 'tall' ? 'aspect-[3/4]' :
    aspect === 'wide' ? 'aspect-[4/3]' :
    'aspect-square';

  return (
    <div
      ref={itemRef}
      className={`gallery-item relative overflow-hidden cursor-none ${heightClass}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={innerRef}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
        style={{ background: '#3B1F14' }}
      >
        <span className="text-xs tracking-widest uppercase opacity-20" style={{ color: '#F5ECD7' }}>
          {label}
        </span>
      </div>
    </div>
  );
}
