'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ScrambleReveal({ text, className = '' }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitText(textRef.current, {
      type: 'chars',
      charsClass: 'char',
    });

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const originalText = split.chars.map(char => char.textContent);

    gsap.fromTo(
      split.chars,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.05,
        stagger: {
          each: 0.05,
          onStart: function() {
            const char = this.targets()[0];
            const index = split.chars.indexOf(char);
            let iterations = 0;

            const interval = setInterval(() => {
              char.textContent = chars[Math.floor(Math.random() * chars.length)];
              iterations++;

              if (iterations >= 5) {
                clearInterval(interval);
                char.textContent = originalText[index];
              }
            }, 50);
          }
        },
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
