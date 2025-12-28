'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function SplitReveal({ text, className = '' }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitText(textRef.current, {
      type: 'chars',
      charsClass: 'char',
    });

    const midpoint = Math.floor(split.chars.length / 2);
    const firstHalf = split.chars.slice(0, midpoint);
    const secondHalf = split.chars.slice(midpoint);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top 80%',
      },
    });

    tl.fromTo(
      firstHalf,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.02, ease: 'power3.out' }
    ).fromTo(
      secondHalf,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.02, ease: 'power3.out' },
      '<'
    );

    return () => split.revert();
  }, []);

  return <div ref={textRef} className={className}>{text}</div>;
}
