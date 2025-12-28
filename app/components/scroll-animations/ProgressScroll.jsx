'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProgressScroll() {
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current || !barRef.current) return;

    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          setProgress(Math.round(self.progress * 100));
        },
      },
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="min-h-[200vh] relative">
      {/* Fixed progress bar */}
      <div className="fixed top-0 left-0 right-0 h-2 bg-gray-800 z-50">
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Content */}
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-8xl font-bold mb-4">{progress}%</h2>
          <p className="text-2xl text-gray-400">Scroll Progress</p>
        </div>
      </div>
    </div>
  );
}
