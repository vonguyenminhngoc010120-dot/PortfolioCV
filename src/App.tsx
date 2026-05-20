import React, { useEffect, useRef } from 'react';
import { Globe, ArrowRight, Instagram, Twitter } from 'lucide-react';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeAnimationRef = useRef<number | null>(null);
  const fadingOutRef = useRef<boolean>(false);

  // Custom JS requestAnimationFrame Fade System
  const animateOpacity = (
    video: HTMLVideoElement,
    targetOpacity: number,
    duration: number,
    onComplete?: () => void
  ) => {
    if (fadeAnimationRef.current) {
      cancelAnimationFrame(fadeAnimationRef.current);
    }

    const startOpacity = parseFloat(video.style.opacity || '0');
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Khôi phục mượt mà từ opacity hiện tại thay vì nhảy số đột ngột
      const currentOpacity = startOpacity + (targetOpacity - startOpacity) * progress;
      video.style.opacity = currentOpacity.toString();

      if (progress < 1) {
        fadeAnimationRef.current = requestAnimationFrame(step);
      } else if (onComplete) {
        onComplete();
      }
    };

    fadeAnimationRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Khởi tạo trạng thái ban đầu cho video
    video.style.opacity = '0';

    const handleLoadedData = () => {
      animateOpacity(video, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      
      const timeLeft = video.duration - video.currentTime;

      // Kích hoạt fade-out khi còn đúng 0.55s trước khi hết video
      if (timeLeft <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        animateOpacity(video, 0, 500);
      }
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      // Chờ 100ms sau khi kết thúc, reset time và lặp lại vòng lặp
      setTimeout(() => {
        video.currentTime = 0;
        video.play().then(() => {
          fadingOutRef.current = false;
          animateOpacity(video, 1, 500);
        }).catch((err) => console.error("Video play interrupted:", err));
      }, 100); // 100ms
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      if (fadeAnimationRef.current) cancelAnimationFrame(fadeAnimationRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black overflow-hidden relative flex flex-col justify-between font-sans selection:bg-white/20 selection:text-white">
      
      {/* Google Font Import & Custom Liquid Glass Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
        
        .liquid-glass {
          background: rgba(255, 255, 255, 0.01);
          background-blend-mode: luminosity;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .liquid-glass::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}</style>

      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
          muted
          autoPlay
          playsInline
        />
        {/* Dark Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70 pointer-events-none" />
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-20 pl-6 pr-6 py-6 w-full">
        <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto">
          {/* Left Side: Logo & Links */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-white font-semibold text-lg">
              <Globe size={24} className="text-white" />
              <span>Asme</span>
            </div>
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Features</a>
              <a href="#pricing" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Pricing</a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors text-sm font-medium">About</a>
              {/* Thêm thông tin Lớp & Ngày sinh vào hệ thống Nav links bảo toàn cấu trúc */}
              <span className="text-white/40 text-sm font-medium">|</span>
              <span className="text-white/60 text-sm font-medium">Class: 6.1</span>
              <span className="text-white/60 text-sm font-medium">DOB: 1/1/2014</span>
            </div>
          </div>

          {/* Right Side: Actions */}
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-white/80 transition-colors text-sm font-medium bg-transparent border-none cursor-pointer">
              Sign Up
            </button>
            <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Login (Elli)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]">
        {/* Main Heading */}
        <h1 
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap"
        >
          Built for the curious
        </h1>

        {/* Dynamic Interactive Container */}
        <div className="max-w-xl w-full space-y-4">
          {/* Email Input Bar */}
          <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 text-base"
            />
            <button 
              className="bg-white rounded-full p-3 text-black hover:bg-white/90 transition-colors flex items-center justify-center"
              aria-label="Submit email"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Subtitle Text (Đã tích hợp toàn bộ data cá nhân của bạn một cách mượt mà) */}
          <p className="text-white text-sm leading-relaxed px-4">
            Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates. 
            Proudly curated by <span className="text-white font-medium underline decoration-white/30">Võ Nguyễn Minh Ngọc</span> (Age: 12), 
            who excels in <span className="italic text-white/90">Math, Science, and English</span>.
          </p>

          {/* Manifesto Button */}
          <div className="pt-2">
            <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors inline-block">
              Read our Manifesto
            </button>
          </div>
        </div>
      </main>

      {/* Social Icons Footer */}
      <footer className="relative z-10 flex justify-center gap-4 pb-12">
        <button 
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Instagram"
        >
          <Instagram size={20} />
        </button>
        <button 
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Twitter"
        >
          <Twitter size={20} />
        </button>
        <button 
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Website"
        >
          <Globe size={20} />
        </button>
      </footer>

    </div>
  );
}
