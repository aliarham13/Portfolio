// components/ProjectModal.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertTriangle } from "lucide-react";
import { useEffect } from "react"; // Added useEffect

// Defining the shape of our project data
interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  caseStudy: {
    overview: string;
    architecture: string[];
    challenges: string;
  };
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  // CORRECT WAY: Handle body scroll locking in useEffect to avoid lag during render
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          
          {/* OPTIMIZED BACKDROP:
              We REMOVED 'backdrop-blur-md'. This was the cause of the severe lag.
              Instead, we use a darker semi-translucent gradient. Still looks dark and 
              premium, but costs near-zero resources to render.
          */}
          <motion.div
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gradient-to-br from-black/95 via-background/90 to-black/95"
          />

          {/* THE MODAL:
              We add 'transform-gpu' to the main card to ensure hardware 
              acceleration during the entry/exit animations.
          */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }} // Sligthly faster, less "bouncy" for performance
            className="glass relative z-10 flex h-full max-h-[90vh] w-full max-w-5xl transform-gpu flex-col overflow-hidden rounded-2xl bg-[#0a0a0a]/98 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 bg-white/2 p-6 md:p-8">
              <div>
                <p className="mb-2 text-sm font-bold tracking-widest text-accent uppercase">
                  {project.category}
                </p>
                <h3 className="text-3xl font-black text-white md:text-5xl">{project.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full bg-white/10 p-3 text-gray-400 transition-all hover:bg-accent hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Scrollable Deep Dive Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              
             {/* Tech Stack */}
             <div className="mb-10 flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                
                {/* Left Column: Overview & Challenges */}
                <div className="flex flex-col gap-8 lg:col-span-1">
                  <div>
                    <h4 className="mb-4 text-xl font-bold text-white">The Objective</h4>
                    <p className="text-lg leading-relaxed text-gray-400">
                      {project.caseStudy.overview}
                    </p>
                  </div>
                  
                  <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
                    <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-red-400">
                      <AlertTriangle size={20} /> The Hurdle
                    </h4>
                    <p className="leading-relaxed text-gray-400">
                      {project.caseStudy.challenges}
                    </p>
                  </div>
                </div>

                {/* Right Column: Architecture Details */}
                <div className="lg:col-span-2">
                  <h4 className="mb-6 text-2xl font-bold text-white">System Architecture & Execution</h4>
                  <div className="flex flex-col gap-4">
                    {project.caseStudy.architecture.map((point, i) => (
                      <div key={i} className="flex items-start gap-4 rounded-xl border border-white/5 bg-white/5 p-6 transition-colors hover:border-white/10 hover:bg-white/10">
                        <CheckCircle2 className="mt-1 shrink-0 text-accent" size={24} />
                        <p className="text-lg text-gray-300">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}