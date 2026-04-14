// components/Studio.tsx
"use client";

import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import Image from "next/image";

export default function Studio() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-24 md:px-8 lg:py-32">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-background to-background pointer-events-none"></div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
            After Hours
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Moonlight Beats Studio
          </h2>
          <div className="mt-6 h-1 w-20 rounded-full bg-accent opacity-50"></div>
          <p className="mt-8 max-w-2xl text-lg text-gray-400">
            When I am not architecting software, I am an intermediate music producer specializing in mixing and mastering. Curating the ultimate late-night drive chill vibe.
          </p>
        </motion.div>

        {/* Studio Grid: Channel Card (Left) + Mashups (Right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Main Channel Link Card */}
          <motion.a
            href="https://www.youtube.com/@MoonlightBeats1" // REPLACE THIS URL WITH YOUR ACTUAL CHANNEL URL
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 hover:border-accent/40 lg:col-span-1 lg:min-h-[400px]"
          >
            {/* Subtle glow effect behind the logo */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            
            <div className="relative mb-6 flex aspect-square h-32 w-32 transform-gpu items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black/50 shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/50">
               <Image 
                 src="/Moonlightbeats.png" // Must match public folder filename
                 alt="Moonlight Beats Logo"
                 fill
                 className="object-cover"
                 sizes="(max-width: 128px) 100vw, 128px"
                 priority // Tell Next.js to load this immediately
               />
            </div>
            
            <h3 className="text-2xl font-bold text-white">Moonlight Beats</h3>
            <p className="mt-2 text-sm text-gray-400">Subscribe for late night mixes</p>
            
            <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-accent opacity-80 transition-opacity group-hover:opacity-100">
              Visit Channel <ExternalLink size={16} />
            </div>
          </motion.a>

          {/* Embedded Mashups Column */}
          <div className="flex flex-col gap-8 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass overflow-hidden rounded-2xl p-2"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black/50">
              <iframe width="100%" height="100%" src="https://www.youtube.com/embed/XIHQX6sfIsc?si=aFewgbOu9HUreWZo" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen></iframe>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass overflow-hidden rounded-2xl p-2"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black/50">
              <iframe width="100%" height="100%" src="https://www.youtube.com/embed/qNWXMeUyS2Q?si=D5CPyDrh-L3ggpqK" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen></iframe>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}