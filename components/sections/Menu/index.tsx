'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CATEGORIES, MENU_ITEMS, type Category } from '@/lib/menu-data';

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
  const [active, setActive] = useState<Category>('pizza');
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  /* Heading entrance */
  useEffect(() => {
    if (!headingRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(headingRef.current, { opacity: 0, y: 32 });
      gsap.to(headingRef.current, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* Animate items on category switch */
  useEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('li');
    gsap.fromTo(items,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
    );
  }, [active]);

  const items = MENU_ITEMS.filter((i) => i.category === active);

  return (
    <section ref={sectionRef} id="menu" className="py-24 md:py-36 px-6 md:px-12" style={{ background: '#F5ECD7' }}>
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C0392B' }}>
              Da Mangiare
            </p>
            <h2
              ref={headingRef}
              className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-none"
              style={{ color: '#3B1F14' }}
            >
              Il Menu
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className="relative px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300"
                style={{
                  color: active === cat.id ? '#F5ECD7' : '#3B1F14',
                  background: active === cat.id ? '#3B1F14' : 'transparent',
                  border: '1px solid',
                  borderColor: active === cat.id ? '#3B1F14' : '#3B1F1440',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items list */}
        <ul ref={listRef} className="divide-y" style={{ borderColor: '#3B1F1415' }}>
          {items.map((item) => (
            <li
              key={item.id}
              className="group flex items-start justify-between gap-6 py-7 md:py-8"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="font-serif text-xl md:text-2xl leading-none" style={{ color: '#3B1F14' }}>
                    {item.name}
                  </h3>
                  {item.featured && (
                    <span
                      className="text-[9px] tracking-[0.25em] uppercase px-2 py-0.5 rounded-full"
                      style={{ background: '#C0392B20', color: '#C0392B' }}
                    >
                      Chef&apos;s Pick
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#3B1F14', opacity: 0.55 }}>
                  {item.description}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <span className="font-serif text-lg md:text-xl" style={{ color: '#3B1F14' }}>
                  {item.price.toLocaleString('ko-KR')}
                </span>
                <span className="text-xs ml-1" style={{ color: '#3B1F14', opacity: 0.4 }}>원</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer note */}
        <p className="mt-10 text-xs text-center leading-relaxed" style={{ color: '#3B1F14', opacity: 0.4 }}>
          모든 메뉴는 당일 재료 기준으로 변경될 수 있습니다 · 알레르기 문의는 직원에게
        </p>
      </div>
    </section>
  );
}
