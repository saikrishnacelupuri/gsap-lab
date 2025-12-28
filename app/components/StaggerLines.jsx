'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StaggerLines({ lines, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const lineElements = containerRef.current.querySelectorAll('.stagger-line');

    gsap.fromTo(
      lineElements,
      { opacity: 0, x: -50, rotateY: -20 },
      {
        opacity: 1,
        x: 0,
        rotateY: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <div ref={containerRef} className={className} style={{ perspective: '1000px' }}>
      {lines.map((line, i) => (
        <div
          key={i}
          className="stagger-line"
          style={{ transformOrigin: 'left' }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
