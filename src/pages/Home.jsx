import React, { useRef, useEffect } from 'react';

function Home() {
  const videoRef = useRef(null);
  const fadingOutRef = useRef(false);
  const animFrameRef = useRef(null);

  function fadeVideo(video, from, to, duration, onDone) {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const start = performance.now();

    function step(now) {
      const t = Math.min((now - start) / duration, 1);

      video.style.opacity = from + (to - from) * t;

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        video.style.opacity = to;
        if (onDone) onDone();
      }
    }

    animFrameRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = 0;

    const handleCanPlay = () => {
      fadeVideo(video, 0, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (
        !fadingOutRef.current &&
        video.duration - video.currentTime <= 0.55
      ) {
        fadingOutRef.current = true;
        fadeVideo(video, parseFloat(video.style.opacity) || 1, 0, 500);
      }
    };

    const handleEnded = () => {
      video.style.opacity = 0;
      fadingOutRef.current = false;

      setTimeout(() => {
        video.currentTime = 0;
        video.play();
        fadeVideo(video, 0, 1, 500);
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);

      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black overflow-hidden relative flex flex-col">

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
        style={{ opacity: 0, zIndex: 0 }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        style={{ zIndex: 1 }}
      />

      {/* Hero Content */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center px-6 text-center"
        style={{ zIndex: 2, marginTop: '-60px' }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');

          .liquid-glass {
            background: rgba(255,255,255,0.01);
            background-blend-mode: luminosity;
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            border: none;
            box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
            position: relative;
            overflow: hidden;
          }

          .liquid-glass::before {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            padding: 1.4px;

            background: linear-gradient(
              180deg,
              rgba(255,255,255,0.45) 0%,
              rgba(255,255,255,0.15) 20%,
              rgba(255,255,255,0) 40%,
              rgba(255,255,255,0) 60%,
              rgba(255,255,255,0.15) 80%,
              rgba(255,255,255,0.45) 100%
            );

            -webkit-mask:
              linear-gradient(#fff 0 0) content-box,
              linear-gradient(#fff 0 0);

            -webkit-mask-composite: xor;
            mask-composite: exclude;

            pointer-events: none;
          }
        `}</style>

        {/* Heading */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Exchange Skills, Grow Together
        </h1>

        {/* Email + CTA */}
        <div className="max-w-xl w-full space-y-4">

          {/* Email Bar */}
          <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-white placeholder-white/40 text-base outline-none"
            />

            <button className="bg-white rounded-full p-3 text-black hover:bg-white/90 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>

          {/* Subtitle */}
          <p className="text-white/70 text-sm leading-relaxed px-4">
            Teach what you know. Learn what you don't. Join thousands of people exchanging skills every day.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Browse Skills →
            </button>
          </div>

        </div>
      </div>

      {/* Social Icons */}
      <div
        className="relative flex justify-center gap-4 pb-12"
        style={{ zIndex: 2 }}
      >
        {["Instagram", "Twitter", "Globe"].map((name) => (
          <button
            key={name}
            aria-label={name}
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              {name === "Instagram" && (
                <>
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </>
              )}

              {name === "Twitter" && (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M22 4s-2.8 1.7-4.2 2.1A5.5 5.5 0 003 9.5c0 .7.1 1.3.2 1.9C7 11.1 11 9 14 5.5c-.5 2-2 4-4.5 5.5 1.5.1 4-.5 5.5-2-.2 1.5-1 3-2.5 4 1.5 0 3.5-.5 4.5-2C17 14 14 17 9 17c-4 0-7-3-7-7a7 7 0 0113-3.6"
                />
              )}

              {name === "Globe" && (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
                </>
              )}
            </svg>
          </button>
        ))}
      </div>

    </div>
  );
}

export default Home;