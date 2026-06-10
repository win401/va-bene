'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HOURS = [
  { day: '화 – 금', time: '12:00 – 21:00' },
  { day: '토 – 일', time: '11:00 – 22:00' },
  { day: '월요일', time: '정기 휴무' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const items = contentRef.current?.querySelectorAll('.reveal-item');
      if (!items) return;
      gsap.set(items, { opacity: 0, y: 24 });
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

  return (
    <section ref={sectionRef} id="contact" className="py-24 md:py-36 px-6 md:px-12" style={{ background: '#3B1F14' }}>
      <div className="mx-auto max-w-5xl" ref={contentRef}>

        {/* Header */}
        <div className="reveal-item mb-16 text-center">
          <p className="mb-3 text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C0392B' }}>
            Vieni a Trovarci
          </p>
          <h2 className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-none" style={{ color: '#F5ECD7' }}>
            Visit Us
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Address */}
          <div className="reveal-item flex flex-col gap-3">
            <h3 className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#C0392B' }}>
              Location
            </h3>
            <p className="font-serif text-lg leading-relaxed" style={{ color: '#F5ECD7' }}>
              경기도 수원시<br />팔달구 행궁동
            </p>
            <p className="text-sm" style={{ color: '#EAD9BC', opacity: 0.5 }}>
              수원 화성 행궁 인근<br />주차 가능
            </p>
            <a
              href="https://map.naver.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: '#C0392B' }}
            >
              지도 보기 →
            </a>
          </div>

          {/* Hours */}
          <div className="reveal-item flex flex-col gap-3">
            <h3 className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#C0392B' }}>
              Hours
            </h3>
            <div className="flex flex-col gap-3">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between">
                  <span className="text-sm" style={{ color: '#EAD9BC', opacity: 0.6 }}>{h.day}</span>
                  <span className="font-serif text-sm" style={{ color: '#F5ECD7' }}>{h.time}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs" style={{ color: '#EAD9BC', opacity: 0.35 }}>
              * 운영시간은 변동될 수 있습니다
            </p>
          </div>

          {/* Reservation */}
          <div className="reveal-item flex flex-col gap-4">
            <h3 className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#C0392B' }}>
              Reservation
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#EAD9BC', opacity: 0.7 }}>
              예약은 전화 또는 카카오톡으로<br />문의해 주세요.
            </p>
            <a
              href="tel:010-0000-0000"
              className="font-serif text-2xl transition-opacity hover:opacity-70"
              style={{ color: '#F5ECD7' }}
            >
              010-0000-0000
            </a>
            <a
              href="https://pf.kakao.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase transition-colors"
              style={{
                background: '#F5ECD7',
                color: '#3B1F14',
              }}
            >
              카카오 채널 문의
            </a>
          </div>
        </div>

        {/* Map placeholder */}
        <div
          className="reveal-item mt-16 w-full h-48 md:h-64 flex items-center justify-center rounded-sm"
          style={{ background: '#2A160D' }}
        >
          <span className="text-xs tracking-widest uppercase opacity-20" style={{ color: '#F5ECD7' }}>
            지도 — 사장님 확인 후 embed 예정
          </span>
        </div>

        {/* Footer */}
        <div className="reveal-item mt-16 flex flex-col items-center gap-4 text-center">
          <div className="font-serif italic text-2xl" style={{ color: '#C0392B' }}>
            Va Bene Trattoria
          </div>
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#EAD9BC', opacity: 0.3 }}>
            © 2024 Va Bene Trattoria · 행궁동, 수원
          </p>
        </div>
      </div>
    </section>
  );
}
