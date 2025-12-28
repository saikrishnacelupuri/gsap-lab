'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function SkewReveal({ text, className = '' }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitText(textRef.current, {
      type: 'words',
      wordsClass: 'word',
    });

    gsap.fromTo(
      split.words,
      {
        skewX: 30,
        x: -100,
        opacity: 0,
      },
      {
        skewX: 0,
        x: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      }
    );

    return () => split.revert();
  }, []);

  return <div ref={textRef} className={className}>{text}</div>;
}
