// components/Footer.tsx
"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-white/5 bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold text-white">Ali Arham Mujahid</h4>
            <p className="mt-1 text-sm text-gray-500">Full-Stack Software Engineer</p>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/aliarham13" target="_blank" className="text-gray-400 transition-colors hover:text-accent">GitHub</a>
            <a href="https://www.linkedin.com/in/ali-arham-mujahid/" target="_blank" className="text-gray-400 transition-colors hover:text-accent">LinkedIn</a>
            <a href="mailto:your.arhamalimughal03@gmail.com" target="_blank" className="text-gray-400 transition-colors hover:text-accent">Contact</a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-sm text-gray-600"
        >
          <p>&copy; {currentYear} Ali Arham Mujahid. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}