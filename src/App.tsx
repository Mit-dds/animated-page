/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { ArrowDown, Zap, Shield, Globe, Cpu, Layers, Maximize } from 'lucide-react';
import Lenis from 'lenis';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

function NeuralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
      
      // Pronounced mouse reaction
      const targetX = state.mouse.x * 2;
      const targetY = state.mouse.y * 1.5;
      const targetRotationX = state.mouse.y * 0.5;
      const targetRotationY = state.mouse.x * 0.5;

      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);
      
      meshRef.current.rotation.x += THREE.MathUtils.lerp(0, targetRotationX, 0.1);
      meshRef.current.rotation.y += THREE.MathUtils.lerp(0, targetRotationY, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#ffffff"
          attach="material"
          distort={0.5}
          speed={3}
          roughness={0.1}
          metalness={0.9}
          emissive="#ffffff"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
}

const CAPSULES = [
  {
    id: 1,
    title: "Classic Capsule",
    description: "Our signature design, blending brutalist architecture with organic comfort.",
    image: "https://picsum.photos/seed/capsule1/1600/900",
    color: "#1a1a1a"
  },
  {
    id: 2,
    title: "Terrace Capsule",
    description: "Elevated living with panoramic views and integrated outdoor spaces.",
    image: "https://picsum.photos/seed/capsule2/1600/900",
    color: "#2a2a2a"
  },
  {
    id: 3,
    title: "Desert Capsule",
    description: "A secluded retreat designed to harmonize with arid landscapes.",
    image: "https://picsum.photos/seed/capsule3/1600/900",
    color: "#1f1f1f"
  }
];

const TIMELINE = [
  {
    // phase: "Phase A: Before The Call",
    // headline: "Know more before you answer.",
    cards: [
      { 
        title: "Smart Caller Pop-Up", 
        desc: "Client details appear instantly as the phone rings, giving you immediate context.",
        image: "https://picsum.photos/seed/workflow1/800/600"
      },
      { 
        title: "One-Click File Access", 
        desc: "Open the full client record without interrupting your current workflow.",
        image: "https://picsum.photos/seed/workflow2/800/600"
      }
    ]
  },
  {
    // phase: "Phase B: During The Call",
    // headline: "Captured & understood in real time.",
    cards: [
      { 
        title: "Live Transcription", 
        desc: "Words documented and searchable in real time as the conversation unfolds.",
        image: "https://picsum.photos/seed/workflow4/800/600"
      },
      { 
        title: "Notes Taken Automatically", 
        desc: "Key points and action items identified instantly as you speak.",
        image: "https://picsum.photos/seed/workflow5/800/600"
      }
    ]
  },
  {
    // phase: "Phase C: After The Call",
    // headline: "Clear on what happens next.",
    cards: [
      { 
        title: "AI Call Summaries", 
        desc: "Key points and follow-ups clearly identified for immediate action.",
        image: "https://picsum.photos/seed/workflow6/800/600"
      },
      { 
        title: "Sentiment Analysis", 
        desc: "Deep visibility into client sentiment and agent performance metrics.",
        image: "https://picsum.photos/seed/workflow7/800/600"
      }
    ]
  }
];

const PROCESS_STEPS = [
  { title: "Main Intelligence Dashboard", desc: "Central view of agency performance and key metrics." },
  { title: "AI Analytics Dashboard", desc: "Trends, performance, and missed opportunities identified by AI." },
  { title: "Leaderboards", desc: "Compare teams, branches, and individuals to drive performance." },
  { title: "Coaching Dashboard", desc: "Actionable insights on how to improve call handling and conversion." }
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const choreoRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trustMarqueeRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardContentRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const workflowSectionRef = useRef<HTMLDivElement>(null);
  const workflowCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useGSAP(() => {
    // 1. Custom Cursor
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.1 });
      gsap.to(followerRef.current, { x: e.clientX, y: e.clientY, duration: 0.3 });
    };
    window.addEventListener('mousemove', moveCursor);

    // 2. Hero Staggered Reveal (Simulating SplitText)
    const heroChars = heroRef.current?.querySelectorAll('.char');
    if (heroChars) {
      gsap.from(heroChars, {
        y: 100,
        opacity: 0,
        stagger: 0.02,
        duration: 1.5,
        ease: "expo.out",
        delay: 0.5
      });
    }

    // 3. Infinite Marquees
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "none"
    });

    gsap.to(trustMarqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 30,
      ease: "none"
    });

    // 3.5 Hero Video Scroll Effect
    gsap.to(".hero-video", {
      yPercent: 30,
      opacity: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // 3.6 3D AI Core Scroll Effect
    gsap.to(".hero-3d", {
      scale: 1.5,
      opacity: 0,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // 4. Scroll Choreography (Overlapping Stack)
    const choreoTl = gsap.timeline({
      scrollTrigger: {
        trigger: choreoRef.current,
        start: "top top",
        end: "+=400%",
        scrub: 1,
        pin: true,
        onUpdate: (self) => {
          if (progressRef.current) {
            gsap.set(progressRef.current, { height: `${self.progress * 100}%` });
          }
        }
      }
    });

    CAPSULES.forEach((_, index) => {
      const card = cardsRef.current[index];
      const content = cardContentRef.current[index];
      if (!card || !content) return;

      choreoTl.fromTo(card, 
        { y: "100%", scale: 0.9, opacity: 0, filter: "blur(10px)" },
        { y: "0%", scale: 1, opacity: 1, filter: "blur(0px)", duration: 2, ease: "power2.out" },
        index === 0 ? "-=0.5" : "-=1"
      );

      choreoTl.fromTo(content,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=1.5"
      );

      choreoTl.to(card, { scale: 1.02, duration: 1 });

      if (index < CAPSULES.length - 1) {
        choreoTl.to(card, { scale: 0.85, opacity: 0.2, y: "-15%", filter: "blur(4px)", duration: 1.5, ease: "power2.in" });
        choreoTl.to(content, { opacity: 0, duration: 0.5 }, "-=1.5");
      }
    });

    // 5. Workflow Overlapping Stack
    const workflowTl = gsap.timeline({
      scrollTrigger: {
        trigger: workflowSectionRef.current,
        start: "top top",
        end: `+=${TIMELINE.length * 100}%`,
        scrub: 1,
        pin: true,
      }
    });

    workflowCardsRef.current.forEach((card, i) => {
      if (i === 0) return;
      workflowTl.fromTo(card,
        { y: "100vh" },
        { y: "0vh", duration: 1, ease: "none" }
      );
    });

    // 6. Horizontal Scroll Section (Dashboard Slider)
    gsap.to(horizontalRef.current, {
      x: () => -(horizontalRef.current!.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: horizontalSectionRef.current,
        start: "top top",
        end: () => `+=${horizontalRef.current!.scrollWidth}`,
        scrub: 1,
        pin: true,
      }
    });

    // 7. Choose Your Capsule Reveal (Masking)
    gsap.from(".headline-mask", {
      y: "100%",
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".headline-mask",
        start: "top 90%",
      }
    });

    gsap.from(".description-mask", {
      y: "100%",
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.2,
      scrollTrigger: {
        trigger: ".description-mask",
        start: "top 95%",
      }
    });

    gsap.from(".tag-item", {
      y: 30,
      opacity: 0,
      stagger: 0.05,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".tag-item",
        start: "top 95%",
      }
    });

    // 8. Breathtaking Destination Reveal
    gsap.from(".destination-headline-mask", {
      y: "100%",
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".destination-headline-mask",
        start: "top 90%",
      }
    });

    gsap.from(".destination-description-mask", {
      y: "100%",
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.2,
      scrollTrigger: {
        trigger: ".destination-description-mask",
        start: "top 95%",
      }
    });

    gsap.from(".destination-image-mask", {
      scale: 0.8,
      opacity: 0,
      stagger: 0.2,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".destination-image-mask",
        start: "top 90%",
      }
    });

    gsap.from(".location-sub-mask", {
      y: "100%",
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".location-sub-mask",
        start: "top 95%",
      }
    });

    gsap.from(".location-headline-mask", {
      y: "100%",
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".location-headline-mask",
        start: "top 90%",
      }
    });

    // 9. Why Capsules Reveal
    gsap.from(".why-capsules-headline", {
      y: "100%",
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".why-capsules-headline",
        start: "top 90%",
      }
    });

    gsap.from(".why-card", {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".why-grid",
        start: "top 80%",
      }
    });

    return () => window.removeEventListener('mousemove', moveCursor);
  }, { scope: containerRef });

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block whitespace-pre">
        {char}
      </span>
    ));
  };

  return (
    <main ref={containerRef} className="bg-bg text-white font-sans selection:bg-accent selection:text-black">
      {/* Custom Cursor */}
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={followerRef} className="cursor-follower" />

      {/* Background Dot Grid */}
      <div className="dot-grid fixed inset-0 pointer-events-none z-0" />

      {/* UI Overlays */}
      <header className="fixed top-10 left-10 right-10 flex justify-between items-center z-50 mix-blend-difference">
        <div className="text-sm font-bold tracking-[0.2em] uppercase">Choreograph.</div>
        {/* <nav className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold">
          <a href="#" className="hover:text-accent transition-colors">Workflow</a>
          <a href="#" className="hover:text-accent transition-colors">Technology</a>
          <a href="#" className="hover:text-accent transition-colors">Reserve</a>
        </nav> */}
        {/* <div className="font-display italic text-sm opacity-60">Module 02 / Synthesis</div> */}
      </header>

      {/* 1. Hero Section with Video Background */}
      <section ref={heroRef} className="relative h-screen overflow-hidden z-10 flex flex-col items-center justify-center text-center px-6">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="hero-video absolute inset-0 w-full h-full object-cover opacity-40 z-0"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-over-a-mountain-range-4330-large.mp4" type="video/mp4" />
        </video>

        {/* 3D AI Core */}
        <div className="hero-3d absolute inset-0 z-10 pointer-events-none">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <NeuralCore />
          </Canvas>
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none overflow-hidden whitespace-nowrap z-10">
          <div ref={marqueeRef} className="flex gap-20">
            {[...Array(10)].map((_, i) => (
              <h1 key={i} className="text-[15vw] font-black uppercase tracking-tighter opacity-[0.03] leading-none">
                Transition
              </h1>
            ))}
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-display mb-6 relative z-20 overflow-hidden py-2">
          {splitText("Neural Voice")}
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed tracking-wide uppercase font-medium relative z-20"
        >
          Exploration Phase: Deep architectural layering enables a seamless narrative flow.
        </motion.p>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-24 z-20">
          <ArrowDown className="w-4 h-4 text-muted" />
        </motion.div>
      </section>

      {/* 2. Breathtaking Destination Section */}
      <section className="py-32 px-10 relative z-10 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-24">
            {/* Large Masked Headline */}
            <div className="overflow-hidden">
              <h2 className="text-3xl md:text-6xl max-w-[90%] font-display leading-[1.1] tracking-tighter destination-headline-mask">Welcome to a world of wild California desert with Capsules, where you will discover exquisite nature observing it from capsule houses. nestled in the one of the most breathtaking destination on the United States.</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-20 items-center">
              {/* Left Column: Oval Images */}
              {/* <div className="md:w-1/2 flex gap-6">
                <div className="w-1/2 aspect-square rounded-full overflow-hidden shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/desert1/800/800" 
                    className="w-full h-full object-cover"
                    alt="Desert Landscape"
                  />
                </div>

                <div className="w-1/2 aspect-square rounded-full overflow-hidden shadow-2xl mt-12">
                  <img 
                    src="https://picsum.photos/seed/desert2/800/800" 
                    className="w-full h-full object-cover"
                    alt="Desert Campfire"
                  />
                </div>
              </div> */}
              <div className='flex gap-2'>
                <div className=' '>
                  <img className='rounded-full w-[300px] h-[190px] object-cover' src="/card-img-3.png" alt="" />
                </div>
                  <div className=' '>
                    <img className='rounded-full w-[300px] h-[190px] object-cover' src="/card-img-4.avif" alt="" />
                  </div>
              </div>

              {/* Right Column: Description */}
              <div className="md:w-1/2 overflow-hidden">
                <p className="text-zinc-400 text-2xl md:text-3xl leading-relaxed font-light destination-description-mask">
                  A place where you can be with yourself and your loved ones.
A place where you can experience unforgettable desert things.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Choreography Section (Classic Capsule images) */}
      <section ref={choreoRef} className="relative h-screen overflow-hidden z-10 bg-bg">
        {/* <div className="fixed right-10 top-1/2 -translate-y-1/2 h-48 w-[2px] bg-white/10 z-50">
          <div ref={progressRef} className="w-full bg-accent shadow-[0_0_15px_rgba(255,255,255,0.3)] h-0" />
          <div className="absolute -right-4 top-0 -translate-y-1/2 text-[10px] font-bold text-accent">02</div>
        </div> */}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {CAPSULES.map((capsule, index) => (
            <div
              key={capsule.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="absolute h-[90vh] rounded-[42px] overflow-hidden border border-white/10 shadow-2xl opacity-0 bg-card-bg"
              style={{ width: '90vw', maxWidth: '1200px' }}
            >
              <img src={capsule.image} alt={capsule.title} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
              <div ref={(el) => { cardContentRef.current[index] = el; }} className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent p-12 md:p-20 flex flex-col justify-end opacity-0">
                <div className="relative z-10">
                  <h2 className="text-6xl md:text-8xl font-display mb-6 tracking-tight leading-none">{capsule.title}</h2>
                  <p className="text-accent text-xs uppercase tracking-[0.4em] font-bold mb-6">Module Perspective // 0{index + 1}</p>
                  <p className="text-white/60 text-xl max-w-xl leading-relaxed font-light">{capsule.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* 3.1 Location Reveal Section */}
      <section className="py-40 px-10 relative z-10 bg-bg text-center">
        <div className="max-w-5xl mx-auto">
          <div className="overflow-hidden mb-8">
            <p className="text-zinc-500 text-sm uppercase tracking-[0.3em] font-bold location-sub-mask">
              Closer than you think
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="text-5xl md:text-8xl font-display leading-[1.1] tracking-tight location-headline-mask">
              Our Capsules<sup>®</sup> are located near Los Angeles with easy <span className="relative inline-block">
                access by road.
                <span className="absolute bottom-2 left-0 w-full h-[2px] bg-white/20" />
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* 2. Trust Marquee Section */}
      <section className="py-20 my-10 bg-zinc-950 border-y border-white/5 relative z-10 overflow-hidden">
        <div ref={trustMarqueeRef} className="flex gap-20 whitespace-nowrap">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex items-center gap-20">
              <span className="text-5xl font-display opacity-20 uppercase tracking-[0.3em]">Trusted by Industry Leaders</span>
              <div className="w-2 h-2 rounded-full bg-accent opacity-20" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Timeline Workflow Section (Overlapping Stack) */}
      <section ref={workflowSectionRef} className="relative h-screen overflow-hidden z-10 bg-bg">
        {TIMELINE.map((phase, i) => (
          <div 
            key={i} 
            ref={(el) => { workflowCardsRef.current[i] = el; }}
            className="absolute inset-0 flex items-center justify-center bg-bg"
            style={{ zIndex: i + 10 }}
          >
            <div className="max-w-7xl mx-auto w-full">
              {/* <div className="mb-12">
                <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">{phase.phase}</span>
                <h3 className="text-5xl md:text-7xl font-display leading-tight">{phase.headline}</h3>
              </div> */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[90vh]">
                {phase.cards.map((card, j) => {
                  const isTextCard = (i + j) % 2 === 0;
                  return (
                    <div key={j} className="relative bg-white/5 border border-white/10 rounded-[52px] overflow-hidden hover:bg-white/10 transition-all duration-700 group h-full">
                      {isTextCard ? (
                        <div className="p-12 flex flex-col items-end text-right h-full justify-start">
                          {/* <div className="flex gap-2 mb-8">
                            {[1, 2, 3].map(dot => (
                              <div key={dot} className={`w-2 h-2 rounded-full ${dot === 1 ? 'bg-accent' : 'bg-white/20'}`} />
                            ))}
                          </div> */}
                          <h4 className="text-4xl md:text-5xl font-display mb-6 leading-tight">{card.title}</h4>
                          <p className="text-muted text-lg leading-relaxed max-w-xs">{card.desc}</p>
                          <div className="mt-auto">
                            <button className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-white/20 pb-2 hover:border-accent transition-colors">
                              Explore Module
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full">
                          <img 
                            src={card.image} 
                            alt={card.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                            referrerPolicy="no-referrer" 
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 4. Choose Your Capsule Section (Replaces Bento Grid) */}
      <section className="py-32 px-10 relative z-10 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-16">
            {/* Large Masked Headline */}
            <div className="overflow-hidden py-4">
              <h2 className="text-[10vw] md:text-[8vw] font-display leading-[0.9] tracking-tighter headline-mask">
                Choose the one<br />you like best
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-20 items-start">
              {/* Left Column: Description */}
              <div className="md:w-1/2 overflow-hidden">
                <p className="text-zinc-400 text-xl md:text-2xl leading-relaxed font-light description-mask">
                  You can choose one of three premium capsule houses in our offer. 
                  Each of our capsules provides the highest quality and meets the 
                  standards adjusted to your needs. Choose the one you like.
                </p>
              </div>

              {/* Right Column: Tags */}
              <div className="md:w-1/2 flex flex-col gap-8">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted">
                  All Capsules® houses—has built<br />based on the same rules:
                </p>
                <div className="flex flex-wrap gap-4">
                  {["Sustainable", "Nature—Care", "Smart", "Privacy", "Spacious", "Glassed-in"].map((tag, i) => (
                    <div 
                      key={i}
                      className="px-8 py-4 border border-white/20 rounded-full text-lg text-white hover:bg-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 Why Capsules Section */}
      <section className="py-32 px-10 relative z-10 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-4 block">Philosophy</span>
            <div className="overflow-hidden">
              <h2 className="text-7xl md:text-9xl font-display leading-[0.9] tracking-tighter why-capsules-headline">
                WHY<br />CAPSULES?
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 why-grid border border-white/10">
            {/* Panoramic View */}
            <div className="md:col-span-2 relative h-[500px] border-r border-b border-white/10 p-12 flex flex-col justify-end overflow-hidden why-card group">
              <img 
                src="https://picsum.photos/seed/stars/1200/800" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" 
                alt="Stars"
              />
              <div className="relative z-10">
                <h3 className="text-3xl font-display mb-4 uppercase tracking-tight">Panoramic View</h3>
                <p className="text-zinc-400 max-w-sm leading-relaxed text-sm">
                  Enjoy the wide panoramic glass that brings the desert inside your living space, creating a seamless connection with nature.
                </p>
              </div>
            </div>

            {/* Silence & Eco-System */}
            <div className="flex flex-col">
              <div className="h-1/2 border-b border-white/10 p-12 why-card">
                <h3 className="text-xl font-display mb-4 uppercase tracking-widest">Silence</h3>
                <p className="text-zinc-500 text-xs leading-relaxed mt-16">
                  Out of the city rush with completely privacy and tranquility. Experience the true essence of the desert.
                </p>
              </div>
              <div className="h-1/2 border-b border-white/10 p-12 why-card">
                <h3 className="text-xl font-display mb-4 uppercase tracking-widest">Eco-System</h3>
                <p className="text-zinc-500 text-xs leading-relaxed mt-16">
                  Eco-friendly materials and energy-efficient systems designed to minimize environmental impact.
                </p>
              </div>
            </div>

            {/* Unforgettable Experience */}
            <div className="md:col-span-3 p-12 flex flex-col md:flex-row justify-between items-center why-card">
              <div className="max-w-2xl">
                <h3 className="text-3xl font-display mb-4 uppercase tracking-tight">Unforgettable Experience</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Let the natural textures and gentle bubbles transport you to a realm of pure, handcrafted bliss. Every sunset feels like a masterpiece from your private capsule.
                </p>
              </div>
              <div className="mt-8 md:mt-0">
                <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 cursor-pointer group">
                  <span className="text-4xl font-light group-hover:rotate-90 transition-transform duration-500">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Horizontal Scroll Process (Dashboard Slider) */}
      <section ref={horizontalSectionRef} className="h-screen overflow-hidden bg-white text-black relative z-10">
        <div ref={horizontalRef} className="flex h-full items-center px-20 gap-20">
          <div className="flex-shrink-0 w-[50vw]">
            <h2 className="text-[10vw] font-display leading-none tracking-tighter">The<br/>Process.</h2>
          </div>
          {PROCESS_STEPS.map((step, i) => (
            <div key={i} className="flex-shrink-0 w-[40vw] h-[60vh] bg-black/5 rounded-3xl p-16 flex flex-col justify-between group hover:bg-black/10 transition-colors duration-500">
              <span className="text-6xl font-display opacity-10">0{i + 1}</span>
              <div>
                <h4 className="text-3xl font-display mb-4">{step.title}</h4>
                <p className="text-black/60 max-w-xs">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="h-screen flex flex-col items-center justify-center bg-bg px-6 relative z-10">
        <div className="text-center max-w-xl">
          <h3 className="text-4xl md:text-6xl font-display mb-8 tracking-tight">Synthesis Complete.</h3>
          <p className="text-muted text-sm mb-12 leading-relaxed">The transition between modules is now finalized. Each perspective has been integrated into the core architecture.</p>
          <button className="group relative px-10 py-4 overflow-hidden border border-white/20 text-white text-xs uppercase tracking-[0.2em] transition-all duration-500">
            <span className="relative z-10 group-hover:text-black transition-colors duration-500">Initialize Next Module</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          </button>
        </div>
      </section>

      <footer className="py-20 px-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-muted text-[10px] uppercase tracking-[0.2em] relative z-10">
        <div>© 2026 Choreograph. All Rights Reserved.</div>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div>LAT: 34.0522° N // LONG: 118.2437° W</div>
      </footer>
    </main>
  );
}
