import TopToBottomReveal from '../../components/image-reveals/TopToBottomReveal';
import BottomToTopReveal from '../../components/image-reveals/BottomToTopReveal';
import LeftToRightReveal from '../../components/image-reveals/LeftToRightReveal';
import RightToLeftReveal from '../../components/image-reveals/RightToLeftReveal';
import CenterOutHorizontal from '../../components/image-reveals/CenterOutHorizontal';
import CenterOutVertical from '../../components/image-reveals/CenterOutVertical';
import DiagonalReveal from '../../components/image-reveals/DiagonalReveal';
import CircleReveal from '../../components/image-reveals/CircleReveal';

export default function ImageAnimations() {
  const images = [
    '/images/dmitry-goykolov-X8Vo9rGVPS8-unsplash.jpg',
    '/images/lightscape-LtnPejWDSAY-unsplash.jpg',
    '/images/philipp-waldhauer-Iay5RmQZo8Q-unsplash.jpg',
    '/images/tom-winckels-I7oLRdM9YIw-unsplash.jpg',
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden pt-20">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center px-8">
        <div className="max-w-6xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 text-center">
            Image Reveal Animations
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 text-center">
            Scroll down to see mask & clip-path reveal techniques
          </p>
        </div>
      </div>

      {/* Animation Sections */}
      <div className="max-w-6xl mx-auto px-8 space-y-[30vh] pb-32">
        {/* 1. Top to Bottom */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            01. Top → Bottom Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(0% 0% 100% 0%) → inset(0%)
            </span>
          </div>
          <TopToBottomReveal
            src={images[0]}
            alt="Top to Bottom Reveal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 2. Bottom to Top */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            02. Bottom → Top Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(100% 0% 0% 0%) → inset(0%)
            </span>
          </div>
          <BottomToTopReveal
            src={images[1]}
            alt="Bottom to Top Reveal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 3. Left to Right */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            03. Left → Right Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(0% 100% 0% 0%) → inset(0%)
            </span>
          </div>
          <LeftToRightReveal
            src={images[2]}
            alt="Left to Right Reveal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 4. Right to Left */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            04. Right → Left Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(0% 0% 0% 100%) → inset(0%)
            </span>
          </div>
          <RightToLeftReveal
            src={images[3]}
            alt="Right to Left Reveal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 5. Center Out Horizontal */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            05. Center → Out (Horizontal)
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(0% 50% 0% 50%) → inset(0%)
            </span>
          </div>
          <CenterOutHorizontal
            src={images[0]}
            alt="Center Out Horizontal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 6. Center Out Vertical */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            06. Center → Out (Vertical)
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: inset(50% 0% 50% 0%) → inset(0%)
            </span>
          </div>
          <CenterOutVertical
            src={images[1]}
            alt="Center Out Vertical"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 7. Diagonal Reveal */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            07. Diagonal Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: polygon() - diagonal sweep
            </span>
          </div>
          <DiagonalReveal
            src={images[2]}
            alt="Diagonal Reveal"
            className="w-full h-[60vh]"
          />
        </section>

        {/* 8. Circle Reveal */}
        <section>
          <div className="mb-6 text-sm text-gray-500 uppercase tracking-wider">
            08. Circle Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              clip-path: circle(0% at 50% 50%) → circle(100%)
            </span>
          </div>
          <CircleReveal
            src={images[3]}
            alt="Circle Reveal"
            className="w-full h-[60vh]"
          />
        </section>
      </div>
    </div>
  );
}
