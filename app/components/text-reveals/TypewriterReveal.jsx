'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function TypewriterReveal({ text, className = '' }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitText(textRef.current, {
      type: 'chars',
      charsClass: 'char',
    });

    gsap.fromTo(
      split.chars,
      {
        opacity: 0,
        visibility: 'hidden',
      },
      {
        opacity: 1,
        visibility: 'visible',
        duration: 0.01,
        stagger: 0.05,
        ease: 'none',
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
