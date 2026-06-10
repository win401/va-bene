'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

interface AnimatedTextProps {
  children: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  triggerOnScroll?: boolean;
}

export default function AnimatedText({
  children,
  as: Tag = 'p',
  className = '',
  delay = 0,
  triggerOnScroll = false,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const split = new SplitText(ref.current, { type: 'lines,words' });

    gsap.set(split.words, { yPercent: 110, opacity: 0 });

    const anim = gsap.to(split.words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.04,
      ease: 'power3.out',
      delay,
      ...(triggerOnScroll && {
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
        },
      }),
    });

    return () => {
      anim.kill();
      split.revert();
    };
  }, [delay, triggerOnScroll]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </Tag>
  );
}
