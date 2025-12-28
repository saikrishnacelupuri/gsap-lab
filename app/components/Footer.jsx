'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-white text-black py-32 z-0">
      <div className="max-w-7xl mx-auto px-8">
        {/* Big CRAFT text */}
        <div className="text-center mb-16">
          <h2 className="text-[12vw] md:text-[10vw] font-bold tracking-tighter leading-none">
            CRAFTツ
          </h2>
        </div>

        {/* Made by link */}
        <div className="text-center">
          <p className="text-sm md:text-base text-gray-600">
            made by{' '}
            <Link
              href="https://krishnacelupuri.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-600 transition-colors font-medium"
            >
              krishnacelupuri.com
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
