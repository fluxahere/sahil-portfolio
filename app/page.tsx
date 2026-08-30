"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Calendar, ArrowUpRight, ChevronLeft, ChevronRight, Terminal, Sparkles, Film, ArrowRight } from "lucide-react";
import Image from "next/image";
import LenisWrapper from "../components/LenisWrapper";
import FilmRunner from "../components/FilmRunner";

// Type definitions for interactive states
interface ReelItem {
  video: string;
  handle: string;
  views: string;
  likes: string;
  comments: string;
  shares: string;
  caption: string;
}

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  video: string;
}

interface ReviewItem {
  quote: string;
  author: string;
  title: string;
  ref: string;
  image: string;
}

interface InfoTag {
  topRightLabel: string;
  topRightVal: string;
  bottomLeftLabel: string;
  bottomLeftVal: string;
}

export default function Home() {
  // Navigation & Timecode States
  const [activeSection, setActiveSection] = useState<string>("01");
  const [showGameModal, setShowGameModal] = useState<boolean>(false);
  const [isPlayingMainReel, setIsPlayingMainReel] = useState<boolean>(true);
  const [isMutedMainReel, setIsMutedMainReel] = useState<boolean>(true);

  // Timecode Generator state
  const [timecode, setTimecode] = useState<string>("00:00:00:00");

  // Reels index
  const [activeReelIdx, setActiveReelIdx] = useState<number>(0);
  const isReelMuted = true;

  // Services hover state
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  // Refs for video elements
  const mainReelRef = useRef<HTMLVideoElement>(null);
  const reelsSectionRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Ticks timeline list
  const navItems = [
    { id: "01", label: "Showreel", hash: "#showreel" },
    { id: "02", label: "Edited For", hash: "#edited-for" },
    { id: "03", label: "Reels", hash: "#reels" },
    { id: "04", label: "Services", hash: "#services" },
    { id: "05", label: "About", hash: "#about" },
    { id: "06", label: "Rates", hash: "#rates" },
    { id: "07", label: "Reviews", hash: "#reviews" },
    { id: "08", label: "Booking", hash: "#booking" },
  ];

  // Dynamic timecode simulation matching video playback or scroll
  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame = (frame + 1) % 24;
      const sec = Math.floor(Date.now() / 1000) % 60;
      const min = Math.floor(Date.now() / 60000) % 60;
      const hr = Math.floor(Date.now() / 3600000) % 24;
      
      const pad = (val: number) => String(val).padStart(2, "0");
      setTimecode(`${pad(hr)}:${pad(min)}:${pad(sec)}:${pad(frame)}`);
    }, 41.67); // ~24 FPS timecode refresh

    return () => clearInterval(interval);
  }, []);

  // Intersect active sections to update navbar
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("data-section-id");
          if (id) setActiveSection(id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = document.querySelectorAll("[data-section-id]");
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  // Handle Main video toggles
  const togglePlayMainReel = () => {
    if (mainReelRef.current) {
      if (isPlayingMainReel) {
        mainReelRef.current.pause();
      } else {
        mainReelRef.current.play().catch(() => {});
      }
      setIsPlayingMainReel(!isPlayingMainReel);
    }
  };

  const toggleMuteMainReel = () => {
    if (mainReelRef.current) {
      mainReelRef.current.muted = !isMutedMainReel;
      setIsMutedMainReel(!isMutedMainReel);
    }
  };

  // Vertical reels mock data
  const reelsData: ReelItem[] = [
    {
      video: "/videos/lv_0_reels_vertical.mp4",
      handle: "@mohd.sahil",
      views: "2.4M views",
      likes: "48.2k",
      comments: "612",
      shares: "1.2k",
      caption: "Autumn drop — shot cold, graded warm. Cut for retention.",
    },
    {
      video: "/videos/comp_1_2.mp4",
      handle: "@mohd.sahil",
      views: "1.8M views",
      likes: "37.1k",
      comments: "488",
      shares: "910",
      caption: "Visual transitions and titles cut.",
    },
    {
      video: "/videos/comp_1_4.mp4",
      handle: "@mohd.sahil",
      views: "920K views",
      likes: "21.6k",
      comments: "204",
      shares: "540",
      caption: "Logo and branding animation showcase.",
    },
    {
      video: "/videos/comp_2.mp4",
      handle: "@mohd.sahil",
      views: "1.5M views",
      likes: "31.4k",
      comments: "389",
      shares: "712",
      caption: "High-tempo sequence pacing.",
    },
  ];

  // Info tags overlay metadata for each vertical reel
  const infoTagsData: InfoTag[] = [
    {
      topRightLabel: "[ EXPORT CONFIG ]",
      topRightVal: "RED 8K ANA / 2.39:1",
      bottomLeftLabel: "[ COLOR GRADING ]",
      bottomLeftVal: "KODAK 2383 / FILM EMULATION",
    },
    {
      topRightLabel: "[ TIMELINE PRESET ]",
      topRightVal: "SPEED RAMP / 120 FPS",
      bottomLeftLabel: "[ SOUND DESIGN ]",
      bottomLeftVal: "KINETIC AUDIO / -6dB PEAK",
    },
    {
      topRightLabel: "[ VFX ENGINE ]",
      topRightVal: "AFTER EFFECTS / 3D CAMERA",
      bottomLeftLabel: "[ RENDERING ]",
      bottomLeftVal: "TURBOPACK H.264 / CRF 24",
    },
    {
      topRightLabel: "[ ANALYTICS ]",
      topRightVal: "+19% USER RETENTION RATE",
      bottomLeftLabel: "[ PACING ]",
      bottomLeftVal: "BEAT-MATCHED TRANSITIONS",
    },
  ];

  // Services data
  const servicesData: ServiceItem[] = [
    {
      id: "01",
      title: "Long-form Edits",
      desc: "Documentaries, essays and brand films cut for the long watch — structured so every beat earns the next.",
      video: "/videos/tiger_demo.mp4",
    },
    {
      id: "02",
      title: "Short-form Reels",
      desc: "Vertical cut-downs built to stop the scroll. Hook in the first second, paced for completion, turned around fast.",
      video: "/videos/lv_0_reels_vertical.mp4",
    },
    {
      id: "03",
      title: "Colour Grade",
      desc: "Log footage graded to feel like film — consistent skin, lifted blacks, a look that carries the whole cut.",
      video: "/videos/fluxa_glass.mp4",
    },
    {
      id: "04",
      title: "Motion & Titles",
      desc: "Titles, lower-thirds and animated type that move with the edit — clean systems that scale across a full series.",
      video: "/videos/cube_3d.mp4",
    },
  ];

  // Reviews data
  const reviewsData: ReviewItem[] = [
    {
      quote: "Ten episodes in, it’s still the right one. Unbelievable. We stopped testing other editors.",
      author: "LEILA FARES",
      title: "HEAD OF BRAND — CITADEL",
      ref: "citadel_master.mov · 00:11:38",
      image: "/images/review_citadel.png",
    },
    {
      quote: "Nobody believes the footage came from our cameras. The grade alone was worth it.",
      author: "SAM OKAFOR",
      title: "DIRECTOR — KARAMA",
      ref: "karama_master.mp4 · 00:01:07",
      image: "/images/review_karama.png",
    },
    {
      quote: "He sends one cut, not options. Paced for absolute viewer retention.",
      author: "DANA KOVAC",
      title: "SHOWRUNNER — MERIDIAN",
      ref: "meridian_master.mp4 · 00:04:12",
      image: "/images/review_meridian.png",
    },
  ];

  // Next/Prev Vertical Reel
  const nextReel = () => {
    setActiveReelIdx((prev) => (prev + 1) % reelsData.length);
  };
  const prevReel = () => {
    setActiveReelIdx((prev) => (prev - 1 + reelsData.length) % reelsData.length);
  };

  // Scroll driven animation logic for the pinned section
  const { scrollYProgress } = useScroll({
    target: reelsSectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let index = 0;
    if (latest < 0.25) {
      index = 0;
    } else if (latest < 0.5) {
      index = 1;
    } else if (latest < 0.75) {
      index = 2;
    } else {
      index = 3;
    }
    if (index !== activeReelIdx) {
      setActiveReelIdx(index);
    }
  });

  // Track video tag play/pause controls based on active index
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeReelIdx) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeReelIdx]);

  // Parallax background text translations
  const shortTextX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const formTextX = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // 3D Perspective phone tilt transforms
  const phoneRotateY = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const phoneRotateX = useTransform(scrollYProgress, [0, 1], [4, -4]);

  return (
    <LenisWrapper>
      {/* Background Vignette & Screen Overlays */}
      <div className="fixed inset-0 vignette-overlay z-10 pointer-events-none" />
      <div className="fixed inset-0 bg-[#0a0a0a] -z-50" />
      
      {/* CRT scanlines effect for authentic cinema monitor style */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] z-50" />

      {/* HEADER / FLOATING NAV BAR */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[rgba(10,10,10,0.4)] backdrop-blur-md border-b border-[rgba(244,242,237,0.06)] px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display font-medium text-lg tracking-tight text-white">MOHD SAHIL</span>
          <span className="bg-[rgba(244,242,237,0.08)] border border-[rgba(244,242,237,0.12)] text-[10px] text-color-fg-muted px-2 py-0.5 rounded font-mono uppercase tracking-wider hidden sm:inline">
            PRO EDITOR
          </span>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.hash}
              className={`flex items-center gap-1.5 text-xs tracking-wider uppercase font-mono transition-colors ${
                activeSection === item.id ? "text-color-accent-orange font-semibold" : "text-color-fg-muted hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[9px] opacity-60 font-medium">({item.id})</span>
            </a>
          ))}
        </nav>

        {/* Dynamic Booking Button */}
        <a
          href="#booking"
          className="group relative flex items-center justify-center bg-color-accent-orange text-white border border-transparent font-mono text-[12px] px-5 py-2.5 rounded-full overflow-hidden hover:bg-color-accent-hover transition-colors font-medium"
        >
          <span className="flex items-center gap-1.5 group-hover:translate-y-[-150%] transition-transform duration-300">
            Let&apos;s roll
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <span className="absolute flex items-center gap-1.5 translate-y-[150%] group-hover:translate-y-[0] transition-transform duration-300">
            Book a call
            <Calendar className="w-3.5 h-3.5" />
          </span>
        </a>
      </header>

      {/* EASTER EGG RETRO DINO FLOATING BADGE */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowGameModal(true)}
          className="flex items-center gap-2 bg-[#121617] border border-[rgba(244,242,237,0.15)] text-[11px] font-mono tracking-wider text-color-fg-muted hover:text-white px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md group hover:bg-[#db3903] hover:border-transparent hover:text-white transition-all cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5 text-color-accent-orange group-hover:text-white transition-colors" />
          <span>PLAY EASTER EGG</span>
        </button>
      </div>

      <main className="w-full">
        {/* SECTION 01: HERO / MAIN SHOWREEL */}
        <section
          id="showreel"
          data-section-id="01"
          className="relative min-h-screen w-full flex flex-col justify-between pt-24 lg:pt-32 pb-16 px-6 lg:px-12 overflow-hidden border-b border-border-subtle"
        >
          {/* Main Background Video Player */}
          <div className="absolute inset-0 -z-20 w-full h-full overflow-hidden">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <video
              ref={mainReelRef}
              autoPlay
              loop
              muted={isMutedMainReel}
              playsInline
              className="w-full h-full object-cover scale-[1.03] filter brightness-[0.7]"
            >
              <source src="/videos/showreel_main.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Timecode and Play Controls row */}
          <div className="w-full flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-color-accent-orange animate-ping" />
              <div className="flex flex-col font-mono">
                <span className="text-[10px] tracking-widest uppercase text-color-fg-dim">REC TIMECODE</span>
                <span className="text-sm font-semibold tracking-wider">{timecode}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black/40 backdrop-blur-sm border border-[rgba(244,242,237,0.1)] rounded-full p-1.5">
              <button
                onClick={togglePlayMainReel}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[rgba(244,242,237,0.1)] transition-colors text-white cursor-pointer"
                title={isPlayingMainReel ? "Pause Reel" : "Play Reel"}
              >
                {isPlayingMainReel ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>
              <button
                onClick={toggleMuteMainReel}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[rgba(244,242,237,0.1)] transition-colors text-white cursor-pointer"
                title={isMutedMainReel ? "Unmute Audio" : "Mute Audio"}
              >
                {isMutedMainReel ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Giant Type title wordmark */}
          <div className="w-full text-center md:text-left z-20 mt-auto">
            <h1 className="font-display font-medium text-[11vw] sm:text-[10vw] lg:text-[9vw] leading-none tracking-tighter text-white uppercase select-none select-all relative">
              MOHD SAHIL
            </h1>
            <p className="mt-6 max-w-xl text-sm sm:text-base text-color-fg-muted font-mono leading-relaxed uppercase tracking-wider">
              <span className="text-white">Cinematic editing</span> for premium creatives and brands — long-form and short-form, cut for <span className="text-white">retention</span> and graded so it feels like <span className="text-white">film.</span>
            </p>
          </div>

          {/* Editor Timeline Markings overlay */}
          <div className="w-full absolute bottom-4 left-0 right-0 z-20 px-6 lg:px-12 hidden md:flex items-center justify-between opacity-50 border-t border-[rgba(244,242,237,0.06)] pt-4 font-mono text-[9px] text-color-fg-dim tracking-widest">
            <span>00:00:00:00 (START)</span>
            <span>00:00:30:00</span>
            <span>00:01:00:00</span>
            <span>00:01:30:00</span>
            <span>00:02:00:00 (END OF SEQUENCE)</span>
          </div>
        </section>

        {/* SECTION 02: EDITED FOR & MARQUEE CREDITS */}
        <section
          id="edited-for"
          data-section-id="02"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0d0d0d] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(02) — EDITED FOR</span>
            <span>00:02:00:00</span>
          </div>

          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Statements */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <h2 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight leading-tight select-none">
                Every frame handled <br />
                <span className="text-color-fg-muted">by the same person.</span>
              </h2>

              {/* Scrolling Credits Marquee Ticker */}
              <div className="relative w-full overflow-hidden h-48 border border-border-subtle rounded-xl bg-black flex items-center justify-center p-4">
                <div className="absolute top-2 left-3 font-mono text-[9px] uppercase tracking-wider text-color-fg-dim">SEQUENCE CREDITS</div>
                <div className="flex flex-col gap-3 text-center">
                  <div className="grid grid-cols-2 gap-x-8 text-left font-mono">
                    <span className="text-color-fg-dim">EDIT</span>
                    <span className="text-white uppercase tracking-wider font-semibold">MOHD SAHIL</span>
                    <span className="text-color-fg-dim">GRADE</span>
                    <span className="text-white uppercase tracking-wider font-semibold">MOHD SAHIL</span>
                    <span className="text-color-fg-dim">SOUND DESIGN</span>
                    <span className="text-white uppercase tracking-wider font-semibold">MOHD SAHIL</span>
                    <span className="text-color-fg-dim">MOTION GRAPHICS</span>
                    <span className="text-white uppercase tracking-wider font-semibold">MOHD SAHIL</span>
                    <span className="text-color-fg-dim">TITLES</span>
                    <span className="text-white uppercase tracking-wider font-semibold">MOHD SAHIL</span>
                    <span className="text-color-fg-dim">CATERING</span>
                    <span className="text-color-accent-orange font-semibold italic uppercase">STILL SAHIL</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 font-mono text-xs uppercase tracking-wider text-color-fg-muted mt-4">
                <p className="flex-1 leading-relaxed"><span className="text-white">Same name on every credit.</span> That’s just how I work. No dilution, complete accountability.</p>
                <p className="flex-1 leading-relaxed">Twelve years cutting documentary, music, and branded projects for world-class artists.</p>
              </div>
            </div>

            {/* Thumbnail Production still */}
            <div className="lg:col-span-5 relative w-full flex flex-col gap-4">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[rgba(244,242,237,0.1)] bg-zinc-950">
                <Image
                  src="/images/sahil.webp"
                  alt="Mohd Sahil - Video Editor Profile Portrait"
                  className="w-full h-full object-cover filter brightness-[0.9]"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                
                {/* Signature rotated sticker */}
                <div className="absolute top-6 right-6 w-32 select-none pointer-events-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] z-20">
                  <Image
                    src="/images/signature.png"
                    alt="Sahil Signature design"
                    className="w-full object-contain rotate-12"
                    width={128}
                    height={64}
                  />
                </div>
              </div>
              
              <div className="flex justify-between items-center font-mono text-[10px] text-color-fg-muted px-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-color-accent-orange" />
                  <span>sahil_master.mov</span>
                </div>
                <span>4K · 24 FPS</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: SHORT-FORM REELS (PORTRAIT PHONE PLAYER) */}
        <section
          ref={reelsSectionRef}
          id="reels"
          data-section-id="03"
          className="relative w-full bg-[#0a0a0a] border-b border-border-subtle"
          style={{ height: "350vh" }}
        >
          {/* Sticky wrapper centered */}
          <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-20 px-6 lg:px-12 overflow-hidden">
            {/* Eyebrow marker */}
            <div className="w-full max-w-6xl mx-auto flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4 z-20">
              <span>(03) — SHORT-FORM REELS</span>
              <span>00:03:00:00</span>
            </div>

            <div className="w-full max-w-6xl mx-auto flex-1 relative flex flex-col items-center justify-center gap-6 z-10">
              
              {/* Sliding text background with smooth horizontal translation */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between text-zinc-900 pointer-events-none select-none z-0 hidden lg:flex font-display font-medium text-[11vw] uppercase tracking-tighter w-full">
                <motion.span style={{ x: shortTextX }}>SHORT</motion.span>
                <motion.span style={{ x: formTextX }}>FORM</motion.span>
              </div>

              {/* 3D Perspective Phone Chassis Container */}
              <motion.div
                style={{
                  perspective: 1200,
                  transformStyle: "preserve-3d",
                  rotateY: phoneRotateY,
                  rotateX: phoneRotateX,
                }}
                className="relative z-10 w-full max-w-xs md:max-w-sm flex-shrink-0 transition-transform duration-200"
              >
                {/* Vertical Reels Phone Mockup (iPhone 17 Pro Max design style) */}
                <div className="w-full rounded-[54px] border-[5px] border-zinc-700/80 bg-zinc-950 shadow-[0_25px_65px_rgba(0,0,0,0.85)] p-[6px] overflow-hidden aspect-[9/16] relative">
                  {/* Sleek Dynamic Island */}
                  <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-40 flex items-center justify-center gap-1 border border-zinc-850/40">
                    <div className="w-1 h-1 rounded-full bg-zinc-900" />
                    <div className="w-0.5 h-0.5 rounded-full bg-blue-900/40" />
                  </div>

                  {/* Screen Wrapper */}
                  <div className="relative w-full h-full rounded-[46px] overflow-hidden bg-black">
                    {reelsData.map((reel, idx) => (
                      <motion.div
                        key={idx}
                        className="absolute inset-0 w-full h-full z-10"
                        initial={{ y: `${(idx - activeReelIdx) * 100}%` }}
                        animate={{ y: `${(idx - activeReelIdx) * 100}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 22 }}
                      >
                        {/* Video Player */}
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          autoPlay
                          loop
                          muted={isReelMuted}
                          playsInline
                          className="w-full h-full object-contain bg-black filter brightness-[0.95]"
                        >
                          <source src={reel.video} type="video/mp4" />
                        </video>

                        {/* Reels Overlays & Controls */}
                        <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 bg-gradient-to-t from-black/85 via-transparent to-black/35 text-white font-sans pointer-events-none">
                          {/* Header handle */}
                          <div className="mt-8 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-semibold">{reel.handle}</span>
                              <span className="text-[9px] bg-red-600 px-1 py-0.5 rounded font-semibold uppercase tracking-wider">LIVE</span>
                            </div>
                            <span className="text-[10px] font-mono text-zinc-300">{reel.views}</span>
                          </div>

                          {/* Right-side interactions */}
                          <div className="self-end flex flex-col items-center gap-5 mt-auto mb-16 pointer-events-auto">
                            <div className="flex flex-col items-center gap-1 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer">
                              <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-[#db3903] transition-all">
                                <Sparkles className="w-4.5 h-4.5 fill-white" />
                              </div>
                              <span>{reel.likes}</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer">
                              <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-[#db3903] transition-all">
                                <Film className="w-4.5 h-4.5" />
                              </div>
                              <span>{reel.comments}</span>
                            </div>
                          </div>

                          {/* Bottom Caption */}
                          <div className="flex flex-col gap-2 pointer-events-auto">
                            <p className="text-xs leading-relaxed text-zinc-200">{reel.caption}</p>
                            
                            {/* Slider Pagination */}
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                              <div className="flex gap-1.5">
                                {reelsData.map((_, dotIdx) => (
                                  <div
                                    key={dotIdx}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                      dotIdx === activeReelIdx ? "w-6 bg-color-accent-orange" : "w-1.5 bg-zinc-600"
                                    }`}
                                  />
                                ))}
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={prevReel}
                                  className="w-6 h-6 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-[#db3903] transition-colors cursor-pointer"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={nextReel}
                                  className="w-6 h-6 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-[#db3903] transition-colors cursor-pointer"
                                >
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* 3D Curvy Arrow Indicators & Info Tags */}
              <div className="absolute inset-0 w-full h-full pointer-events-none z-20 hidden md:block">
                {/* Top Right Spec Tag */}
                <div className="absolute top-[15%] right-[10%] max-w-[220px] text-right pointer-events-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReelIdx}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono"
                    >
                      <div className="text-[10px] text-color-fg-dim tracking-widest uppercase">
                        {infoTagsData[activeReelIdx].topRightLabel}
                      </div>
                      <div className="text-xs font-semibold text-color-accent-orange uppercase mt-1 tracking-wider">
                        {infoTagsData[activeReelIdx].topRightVal}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Left Spec Tag */}
                <div className="absolute bottom-[20%] left-[10%] max-w-[220px] text-left pointer-events-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReelIdx}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono"
                    >
                      <div className="text-[10px] text-color-fg-dim tracking-widest uppercase">
                        {infoTagsData[activeReelIdx].bottomLeftLabel}
                      </div>
                      <div className="text-xs font-semibold text-color-fg-light uppercase mt-1 tracking-wider">
                        {infoTagsData[activeReelIdx].bottomLeftVal}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* SVG 3D Curvy Arrows */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="arrowGradTop" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(244, 242, 237, 0.15)" />
                      <stop offset="100%" stopColor="#db3903" stopOpacity="0.95" />
                    </linearGradient>
                    <linearGradient id="arrowGradBottom" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(244, 242, 237, 0.15)" />
                      <stop offset="100%" stopColor="#db3903" stopOpacity="0.95" />
                    </linearGradient>
                    <filter id="noodleShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.6"/>
                    </filter>
                  </defs>

                  {/* Top Right Curvy Arrow path (noodle style, enters flat horizontally) */}
                  <AnimatePresence mode="wait">
                    <motion.path
                      key={`arrow-top-${activeReelIdx}`}
                      d="M 820 120 C 760 120, 730 190, 765 195 C 795 200, 790 140, 750 160 C 720 180, 725 200, 685 200"
                      fill="none"
                      stroke="url(#arrowGradTop)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#noodleShadow)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                  </AnimatePresence>

                  {/* Top Right Triangle Arrowhead (covers rounded cap, aligned straight horizontal) */}
                  <AnimatePresence mode="wait">
                    <motion.polygon
                      key={`arrowhead-top-${activeReelIdx}`}
                      points="680,200 695,193 695,207"
                      fill="#db3903"
                      filter="url(#noodleShadow)"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.45, duration: 0.25 }}
                    />
                  </AnimatePresence>

                  {/* Bottom Left Curvy Arrow path (noodle style, enters flat horizontally) */}
                  <AnimatePresence mode="wait">
                    <motion.path
                      key={`arrow-bottom-${activeReelIdx}`}
                      d="M 180 480 C 240 480, 270 410, 235 405 C 205 400, 210 460, 250 440 C 280 420, 275 400, 315 400"
                      fill="none"
                      stroke="url(#arrowGradBottom)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#noodleShadow)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                  </AnimatePresence>

                  {/* Bottom Left Triangle Arrowhead (covers rounded cap, aligned straight horizontal) */}
                  <AnimatePresence mode="wait">
                    <motion.polygon
                      key={`arrowhead-bottom-${activeReelIdx}`}
                      points="320,400 305,393 305,407"
                      fill="#db3903"
                      filter="url(#noodleShadow)"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.45, duration: 0.25 }}
                    />
                  </AnimatePresence>
                </svg>
              </div>
            </div>

            {/* Spec descriptions */}
            <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center font-mono text-xs text-color-fg-muted uppercase tracking-wider gap-4 border-t border-[rgba(244,242,237,0.06)] pt-6 z-20">
              <span>SCROLL TO PROGRESS SEQUENCE</span>
              <span>RUNTIME — 0:15 / REEL</span>
              <span>RATIO — 9:16</span>
            </div>
          </div>
        </section>

        {/* SECTION 04: SERVICES (HOVER TO AUTOPLAY VIDEO) */}
        <section
          id="services"
          data-section-id="04"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0d0d0d] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(04) — SERVICES</span>
            <span>00:04:00:00</span>
          </div>

          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
            {/* Left lists cards */}
            <div className="lg:col-span-7 flex flex-col w-full border-t border-[rgba(244,242,237,0.08)]">
              {servicesData.map((item) => (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredService(item.id)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="flex justify-between items-start py-8 border-b border-[rgba(244,242,237,0.08)] group hover:pl-2 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex gap-6 items-start max-w-md">
                    <span className="font-mono text-xs text-color-accent-orange font-semibold pt-1">
                      {item.id}
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display font-medium text-2xl text-white group-hover:text-color-accent-orange transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-color-fg-muted leading-relaxed font-mono">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-color-fg-dim group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              ))}
            </div>

            {/* Right Video Preview Screen (morphs dynamically to match video aspect ratio) */}
            <div className={`lg:col-span-5 sticky top-32 w-full overflow-hidden rounded-2xl border border-[rgba(244,242,237,0.1)] bg-zinc-950 flex items-center justify-center transition-all duration-500 ease-in-out ${
              hoveredService === "02" ? "aspect-[9/16] max-w-[280px] mx-auto" : "aspect-[16/9] w-full"
            }`}>
              <AnimatePresence mode="wait">
                {hoveredService ? (
                  <motion.div
                    key={hoveredService}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full relative"
                  >
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    >
                      <source
                        src={servicesData.find((s) => s.id === hoveredService)?.video}
                        type="video/mp4"
                      />
                    </video>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-3 text-color-fg-dim font-mono text-[11px] uppercase tracking-widest text-center p-8"
                  >
                    <div className="w-10 h-10 rounded-full border border-dashed border-[rgba(244,242,237,0.2)] flex items-center justify-center">
                      <Film className="w-4 h-4" />
                    </div>
                    <span>Hover a service to view timeline cut preview</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* SECTION 05: ABOUT */}
        <section
          id="about"
          data-section-id="05"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0a0a0a] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(05) — ABOUT</span>
            <span>00:05:00:00</span>
          </div>

          <div className="w-full max-w-4xl flex flex-col gap-12 text-center md:text-left">
            <h2 className="font-display font-medium text-4xl sm:text-7xl text-white tracking-tight leading-tight select-none">
              Twelve years editing. <br />
              <span className="text-color-fg-muted">Always on the hotkeys.</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-12 font-mono text-sm leading-relaxed text-color-fg-muted mt-4 border-t border-[rgba(244,242,237,0.06)] pt-12">
              <div className="flex-1 flex flex-col gap-4">
                <p>Based remote or available in the room. I edit commercial campaigns, documentary profiles, and fast short-form retention slate.</p>
                <p>I operate on custom-built workstations with native optical fiber grading support to maintain speed and color precision across all timelines.</p>
              </div>
              <div className="flex-1 flex flex-col gap-4">
                <p>My clients range from award-winning filmmakers to leading consumer brands looking to retain viewer eyes from frame one to end-slate.</p>
                <p>I deliver master cuts that require minimal notes because every single layout, keyframe, and audio track is calculated prior to export.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06: RATES (WITH TICK MARK RULER) */}
        <section
          id="rates"
          data-section-id="06"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0d0d0d] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(06) — RATES</span>
            <span>00:06:00:00</span>
          </div>

          <div className="w-full max-w-6xl flex flex-col gap-16">
            <div className="max-w-2xl">
              <h2 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight leading-tight select-none">
                Clear rates up front. <br />
                <span className="text-color-fg-muted">No surprises later.</span>
              </h2>
            </div>

            {/* Rate Ticks Ruler */}
            <div className="w-full flex flex-col gap-2 pointer-events-none select-none">
              <div className="flex justify-between font-mono text-[9px] text-color-fg-dim">
                <span>RATE CARD — 2026</span>
                <span>USD · EX VAT</span>
              </div>
              
              {/* Divider ruler with ticks */}
              <div className="relative w-full h-4 flex items-end justify-between border-b border-[rgba(244,242,237,0.12)]">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-0.5 bg-[rgba(244,242,237,0.15)] ${
                      i % 6 === 0 ? "h-3.5 bg-color-accent-orange" : i % 3 === 0 ? "h-2" : "h-1"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Rates Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="border border-border-subtle rounded-2xl p-8 bg-black flex flex-col justify-between gap-12 group hover:border-[#db3903] transition-colors">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-xs text-color-fg-dim">01</span>
                    <span className="text-[10px] bg-[rgba(244,242,237,0.06)] border border-white/5 px-2 py-0.5 rounded uppercase tracking-wider text-color-fg-muted">
                      PER FILM
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-medium text-2xl text-white uppercase tracking-tight">One Cut</h3>
                    <p className="text-xs text-color-fg-muted font-mono leading-relaxed">
                      A single film, cut and graded. Documentaries, brand films, essays.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-[rgba(244,242,237,0.06)] pt-6 gap-2 font-mono">
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-widest">ESTIMATED COST</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold text-white">$1,800</span>
                    <span className="text-[10px] text-color-fg-dim uppercase">FROM</span>
                  </div>
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-wider mt-2">
                    RUNTIME 00:20:00 — 01:30:00
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="border border-border-subtle rounded-2xl p-8 bg-black flex flex-col justify-between gap-12 group hover:border-[#db3903] transition-colors">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-xs text-color-fg-dim">02</span>
                    <span className="text-[10px] bg-[rgba(244,242,237,0.06)] border border-white/5 px-2 py-0.5 rounded uppercase tracking-wider text-color-fg-muted">
                      SUBSCRIPTION
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-medium text-2xl text-white uppercase tracking-tight">Retainer</h3>
                    <p className="text-xs text-color-fg-muted font-mono leading-relaxed">
                      A monthly slate. Long-form plus vertical cut-downs, priority turnaround.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-[rgba(244,242,237,0.06)] pt-6 gap-2 font-mono">
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-widest">ESTIMATED COST</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold text-white">$6,400</span>
                    <span className="text-[10px] text-color-fg-dim uppercase">FROM / MONTH</span>
                  </div>
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-wider mt-2">
                    SLATE — 4–8 CUTS / MONTH
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="border border-border-subtle rounded-2xl p-8 bg-black flex flex-col justify-between gap-12 group hover:border-[#db3903] transition-colors">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-xs text-color-fg-dim">03</span>
                    <span className="text-[10px] bg-[rgba(244,242,237,0.06)] border border-white/5 px-2 py-0.5 rounded uppercase tracking-wider text-color-fg-muted">
                      DAY BLOCK
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-medium text-2xl text-white uppercase tracking-tight">Day Rate</h3>
                    <p className="text-xs text-color-fg-muted font-mono leading-relaxed">
                      In the room or remote. Grading days, rescue edits, finishing blocks.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col border-t border-[rgba(244,242,237,0.06)] pt-6 gap-2 font-mono">
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-widest">ESTIMATED COST</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold text-white">$850</span>
                    <span className="text-[10px] text-color-fg-dim uppercase">PER DAY</span>
                  </div>
                  <div className="text-[9px] text-color-fg-dim uppercase tracking-wider mt-2">
                    SESSION — UP TO 10 HRS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 07: CLIENT REVIEWS */}
        <section
          id="reviews"
          data-section-id="07"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0a0a0a] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(07) — CLIENT REVIEWS</span>
            <span>00:07:00:00</span>
          </div>

          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
            {reviewsData.map((review, idx) => (
              <div
                key={idx}
                className="border border-border-subtle bg-[#0c0c0c] rounded-2xl p-8 flex flex-col justify-between gap-12 hover:border-[#db3903] transition-colors relative overflow-hidden"
              >
                {/* Micro background mockup image layout */}
                <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none">
                  <Image
                    src={review.image}
                    alt="Background mockup"
                    className="w-full h-full object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="flex flex-col gap-6 z-10">
                  <span className="font-display text-4xl text-color-accent-orange leading-none">&ldquo;</span>
                  <p className="text-lg font-medium text-white tracking-tight leading-relaxed select-all">
                    {review.quote}
                  </p>
                </div>

                <div className="flex flex-col border-t border-[rgba(244,242,237,0.06)] pt-6 gap-3 z-10">
                  <div className="flex flex-col font-mono">
                    <span className="text-xs font-semibold text-white tracking-wider">{review.author}</span>
                    <span className="text-[9px] text-color-fg-muted uppercase tracking-widest">{review.title}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-color-fg-dim">
                    <span className="w-1.5 h-1.5 rounded-full bg-[rgba(244,242,237,0.2)]" />
                    <span>{review.ref}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 08: BOOKING / FOOTER */}
        <section
          id="booking"
          data-section-id="08"
          className="relative py-24 lg:py-32 w-full flex flex-col items-center bg-[#0d0d0d] px-6 lg:px-12 border-b border-border-subtle"
        >
          {/* Eyebrow marker */}
          <div className="w-full max-w-6xl mb-12 flex justify-between items-center text-xs tracking-wider uppercase font-mono text-color-fg-muted border-b border-[rgba(244,242,237,0.08)] pb-4">
            <span>(08) — BOOKING</span>
            <span>END OF REEL — 00:08:00:00</span>
          </div>

          <div className="w-full max-w-3xl flex flex-col items-center text-center gap-8">
            <h2 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight select-none">
              Ready to edit?
            </h2>
            <p className="text-sm sm:text-base text-color-fg-muted font-mono leading-relaxed uppercase tracking-wider max-w-lg">
              Let&apos;s talk about your next cut. Grab a slot directly on the calendar, start a WhatsApp chat, or shoot an email.
            </p>

            {/* Email form simulator & Booking pills */}
            <div className="w-full mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:mohdsahil1051@gmail.com"
                className="bg-zinc-950 border border-border-subtle hover:border-white font-mono text-xs uppercase tracking-wider text-white px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>EMAIL DIRECT</span>
              </a>
              <a
                href="https://wa.me/919354707594?text=Hi%20Mohd%20Sahil,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20video%20editing%20project!"
                target="_blank"
                rel="noreferrer"
                className="bg-zinc-950 border border-border-subtle hover:border-green-500 font-mono text-xs uppercase tracking-wider text-white px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:text-green-400"
              >
                <span>WHATSAPP CHAT</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noreferrer"
                className="bg-color-accent-orange text-white hover:bg-color-accent-hover font-mono text-xs uppercase tracking-wider px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer font-semibold"
              >
                <span>BOOK A SESSION</span>
                <Calendar className="w-4 h-4" />
              </a>
            </div>

            {/* Direct contact list */}
            <div className="flex flex-col sm:flex-row gap-6 mt-8 text-xs font-mono tracking-wider uppercase text-color-fg-muted">
              <span>EMAIL: <a href="mailto:mohdsahil1051@gmail.com" className="text-white hover:text-color-accent-orange transition-colors">mohdsahil1051@gmail.com</a></span>
              <span className="hidden sm:inline">·</span>
              <span>TEL: <a href="tel:+919354707594" className="text-white hover:text-color-accent-orange transition-colors">+91 9354707594</a></span>
            </div>

            {/* Micro branding footer */}
            <div className="mt-20 font-mono text-[9px] text-color-fg-dim tracking-widest uppercase flex flex-col items-center gap-1">
              <span>© {new Date().getFullYear()} MOHD SAHIL INC. ALL RIGHTS EXPORTED.</span>
              <span>designed for viewer retention</span>
            </div>
          </div>
        </section>
      </main>

      {/* EASTER EGG RETRO DINO MODAL POPUP */}
      <AnimatePresence>
        {showGameModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-lg rounded-3xl border-2 border-zinc-700 bg-zinc-950 p-6 sm:p-8 flex flex-col gap-6 shadow-[0_30px_70px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              {/* Cathode screen curve overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(ellipse_at_center,rgba(0,255,0,0.15)_0%,rgba(0,0,0,0.8)_100%)] z-30" />

              {/* Close Button */}
              <button
                onClick={() => setShowGameModal(false)}
                className="absolute top-4 right-4 text-xs font-mono tracking-wider text-color-fg-muted hover:text-white border border-[rgba(244,242,237,0.12)] bg-black/20 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors cursor-pointer z-40"
              >
                CLOSE [ESC]
              </button>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-mono text-color-accent-orange uppercase tracking-wider font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Easter Egg</span>
                </div>
                <h3 className="font-display font-medium text-2xl text-white">FilmRunner v1.0</h3>
                <p className="text-xs text-color-fg-muted font-mono leading-relaxed">
                  Cinematic dino runner. Jump over film reels, tripods, and clappers. Collect coin reels to boost your frame count.
                </p>
              </div>

              {/* Game Container */}
              <div className="w-full flex items-center justify-center py-2 border border-border-subtle rounded-2xl bg-black/40">
                <FilmRunner
                  boardWidth={360}
                  boardHeight={140}
                  speed={200}
                  accentColor="#db3903"
                  characterColor="#f4f2ed"
                  coinsEnabled={true}
                  showScore={true}
                  difficulty="Medium"
                />
              </div>

              <div className="text-[10px] text-center font-mono text-color-fg-dim tracking-wider select-none uppercase">
                controls: [SPACE] to Jump, focus game container first
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LenisWrapper>
  );
}
