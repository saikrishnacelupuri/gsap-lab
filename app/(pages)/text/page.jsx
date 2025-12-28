import WordReveal from '../../components/wordreveal';
import CharReveal from '../../components/CharReveal';
import SlideUpReveal from '../../components/SlideUpReveal';
import MaskReveal from '../../components/MaskReveal';
import StaggerLines from '../../components/StaggerLines';
import ClipPathReveal from '../../components/ClipPathReveal';
import MaskWordReveal from '../../components/text-reveals/MaskWordReveal';
import MaskLineReveal from '../../components/text-reveals/MaskLineReveal';
import WaveReveal from '../../components/text-reveals/WaveReveal';
import TypewriterReveal from '../../components/text-reveals/TypewriterReveal';
import BounceReveal from '../../components/text-reveals/BounceReveal';
import GlitchReveal from '../../components/text-reveals/GlitchReveal';
import RotateReveal from '../../components/text-reveals/RotateReveal';
import BlurReveal from '../../components/text-reveals/BlurReveal';
import ScaleReveal from '../../components/text-reveals/ScaleReveal';
import ScrambleReveal from '../../components/text-reveals/ScrambleReveal';
import SkewReveal from '../../components/text-reveals/SkewReveal';
import PerspectiveReveal from '../../components/text-reveals/PerspectiveReveal';
import RandomReveal from '../../components/text-reveals/RandomReveal';
import FadeUpReveal from '../../components/text-reveals/FadeUpReveal';
import SplitReveal from '../../components/text-reveals/SplitReveal';

export default function TextAnimations() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden pt-20">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center px-8">
        <div className="max-w-6xl">
          <h1 className="text-6xl md:text-8xl font-light uppercase mb-8 text-center">
            Text Reveal Animations
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 text-center">
            Scroll down to see different GSAP & SplitText techniques
          </p>
        </div>
      </div>

      {/* Animation Sections */}
      <div className="max-w-6xl mx-auto px-8 space-y-[40vh] pb-32">
        {/* 1. Word by Word Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            01. Word by Word Reveal
          </div>
          <WordReveal
            text="The quick brown fox jumps over the lazy dog"
            className="text-5xl md:text-7xl font-light tracking-normal"
          />
        </section>

        {/* 2. Character by Character Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            02. Character Flip Reveal
          </div>
          <CharReveal
            text="GSAP Animations"
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 3. Slide Up Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            03. Slide Up Reveal
          </div>
          <SlideUpReveal
            lines={['Design', 'Engineering', 'Craft']}
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 4. Mask Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            04. Horizontal Mask Reveal
          </div>
          <MaskReveal
            text="Masking creates impact and focus"
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 5. Stagger Lines */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            05. 3D Stagger Lines
          </div>
          <StaggerLines
            lines={['Creating beautiful', 'web experiences', 'with GSAP']}
            className="text-4xl md:text-6xl font-bold space-y-2"
          />
        </section>

        {/* 6. Circular Clip Path Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            06. Circular Clip Path Reveal
          </div>
          <ClipPathReveal
            text="Expanding from center"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 7. SplitText Mask Word Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            07. SplitText Mask Word Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Using SplitText with mask: "words"
            </span>
          </div>
          <MaskWordReveal
            text="Words slide up from behind a mask"
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 8. SplitText Mask Line Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            08. SplitText Mask Line Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Using SplitText with mask: "lines"
            </span>
          </div>
          <MaskLineReveal
            lines={['Lines reveal', 'from behind', 'smooth masks']}
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 9. Wave Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            09. Wave Character Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Staggered sine wave animation
            </span>
          </div>
          <WaveReveal
            text="Rippling wave effect"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 10. Typewriter */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            10. Typewriter Effect
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Classic typing animation
            </span>
          </div>
          <TypewriterReveal
            text="Type writer effect one character at a time"
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 11. Bounce Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            11. Elastic Bounce Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Words bounce in with elastic easing
            </span>
          </div>
          <BounceReveal
            text="Bouncy elastic words pop in"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 12. Glitch Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            12. Glitch Effect
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Random chaos to order
            </span>
          </div>
          <GlitchReveal
            text="GLITCH FROM CHAOS"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 13. 3D Rotate Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            13. 3D Rotate Character Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Characters flip in 3D space
            </span>
          </div>
          <RotateReveal
            text="Rotating characters in 3D"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 14. Blur Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            14. Blur to Sharp Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Characters fade in from blur
            </span>
          </div>
          <BlurReveal
            text="Blur fading into focus"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 15. Scale Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            15. Scale Pop Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Words scale from zero with back ease
            </span>
          </div>
          <ScaleReveal
            text="Pop in with scale"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 16. Scramble Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            16. Scramble Text Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Random characters scramble into place
            </span>
          </div>
          <ScrambleReveal
            text="SCRAMBLE REVEAL"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 17. Skew Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            17. Skew Slide Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Words skew and slide into position
            </span>
          </div>
          <SkewReveal
            text="Skewed slide animation"
            className="text-5xl md:text-7xl font-bold"
          />
        </section>

        {/* 18. Perspective Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            18. 3D Perspective Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Characters fly in from depth
            </span>
          </div>
          <PerspectiveReveal
            text="Flying from 3D space"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 19. Random Position Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            19. Random Position Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Characters gather from random positions
            </span>
          </div>
          <RandomReveal
            text="CHAOS TO ORDER"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 20. Fade Up Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            20. Classic Fade Up Lines
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Simple elegant line-by-line reveal
            </span>
          </div>
          <FadeUpReveal
            text="Classic fade up animation with smooth stagger effect"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>

        {/* 21. Split Apart Reveal */}
        <section>
          <div className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            21. Split from Center Reveal
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Characters split and converge to center
            </span>
          </div>
          <SplitReveal
            text="SPLIT AND CONVERGE"
            className="text-5xl md:text-7xl font-bold text-center"
          />
        </section>
      </div>
    </div>
  );
}
