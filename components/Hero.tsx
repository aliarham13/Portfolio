// components/Hero.tsx
"use client";

import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from "framer-motion";
import { useEffect } from "react";
import Image from "next/image";
import { ChevronsDown } from "lucide-react";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  // NEW: Cinematic Parallax mapping.
  // This shifts your image slightly in the opposite direction of the mouse.
  

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [mouseX, mouseY]);

  const bgTemplate = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(30, 58, 138, 0.25), transparent 80%)`;

  return (
    <section className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-background">
      
      {/* 1. THE CINEMATIC PORTRAIT BACKGROUND */}
      <motion.div 
        className="absolute inset-0 z-0 origin-center"
        /* Removed the style prop that caused the mouse-tracking shift */
        animate={{ scale: [1.0, 1.04, 1.0] }} /* Smoother, more subtle breathe */
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
      >
        <Image 
          src="/AliArham.jpg" 
          alt="Ali Arham Mujahid"
          fill
          className="object-cover object-[center_22%] grayscale opacity-50"
          priority
        />
      </motion.div>

      {/* The Fade Mask: Placed OUTSIDE the motion div so the black fade stays perfectly still while your image moves underneath it */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/20 via-background/60 to-background pointer-events-none"></div>

      {/* 2. THE WATERY GLOW */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: bgTemplate }}
      />

      {/* 3. HERO CONTENT */}
      <div className="relative z-10 px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 text-5xl font-black tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          Ali Arham Mujahid
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="glass mx-auto max-w-2xl rounded-full px-6 py-3 text-lg font-medium text-gray-300 shadow-xl backdrop-blur-md md:text-xl"
        >
          Full-Stack Software Engineer building optimized, high-performance digital experiences.
        </motion.p>
      </div>

      {/* Scroll Indicator with Infinite Bounce */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        // Updated bottom spacing here:
        className="absolute bottom-16 md:bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs font-medium tracking-widest text-gray-400 uppercase">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronsDown size={24} className="text-white opacity-80" />
        </motion.div>
      </motion.div>
    </section>
  );
}