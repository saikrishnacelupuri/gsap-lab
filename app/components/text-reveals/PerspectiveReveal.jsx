'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function PerspectiveReveal({ text, className = '' }) {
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
        z: -500,
        opacity: 0,
        rotationX: -90,
      },
      {
        z: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      }
    );

    return () => split.revert();
  }, []);

  return (
    <div ref={textRef} className={className} style={{ perspective: '1000px' }}>
      {text}
    </div>
  );
}
