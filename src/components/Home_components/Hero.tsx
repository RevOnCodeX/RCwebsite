import React, { Suspense, useEffect, useRef, useState, Component } from 'react';
import { Zap } from 'lucide-react';
import CenterLogo from '../../assets/centerlogo.png';
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';

// ─── Error Boundary ────────────────────────────────────────────────────────────
class SplineErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    console.warn('Spline failed to load (WebGL not supported):', error.message);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ─── Hero Component ────────────────────────────────────────────────────────────
const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);

  useEffect(() => {
    const checkTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(checkTouch);
  }, []);

  // Real cursor tracking for desktop
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Gyro-based movement for mobile
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouchDevice || !window.DeviceOrientationEvent) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (!heroRef.current) return;
      const gamma = event.gamma ?? 0;
      const beta = event.beta ?? 0;
      const x = Math.min(Math.max((gamma + 90) / 180, 0), 1);
      const y = Math.min(Math.max((beta + 180) / 360, 0), 1);
      setMousePos({ x, y });
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Interactive Spline Background */}
      {!isTouchDevice && (
        <div className="absolute inset-0 pointer-events-none bg-neutral-950">
          <SplineErrorBoundary>
            {/* Spinner shown until Spline fires onLoad */}
            {!splineLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
              </div>
            )}
            <Spline
              scene="https://prod.spline.design/eELXmmdwRuXGtrSS/scene.splinecode"
              className="w-full h-full"
              onLoad={() => setSplineLoaded(true)}
            />
          </SplineErrorBoundary>

        </div>
      )}

      <div className="container mx-auto px-4 z-10 font-body">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center mb-4 px-3 py-1 bg-orange-900/30 rounded-full border border-orange-500/30">
            <Zap size={16} className="text-yellow-400 mr-2" />
            <span className="text-sm text-orange-400">
              Building the future, one circuit at a time, since 2020.
            </span>
          </div>

          <img
            src={CenterLogo}
            alt="Robotics Club Logo"
            className="block mx-auto w-full max-w-[550px] h-auto object-contain"
          />

          <p className="text-xl text-neutral-300 mb-8 max-w-xl mx-auto">
            We are a community of creators, thinkers, and builders at VIT Chennai, turning wild ideas into working machines. Dive into robotics, AI, and automation with us.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://linktr.ee/elecrobocommunity"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-md transition-all hover:shadow-lg hover:shadow-orange-500/20 text-lg font-medium font-heading"
            >
              Join Our Club
            </a>
            <button
              className="px-8 py-3 bg-neutral-900 hover:bg-neutral-800 rounded-md border border-neutral-800 transition-all hover:border-orange-500/50 text-lg font-medium font-heading"
              onClick={() => navigate('/events')}
            >
              Explore Events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
