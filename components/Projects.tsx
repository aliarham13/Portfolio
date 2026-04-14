// components/Projects.tsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ProjectModal from "./ProjectModal";

export const projectsData = [
    {
      id: "oculus-series",
      title: "Oculus Series",
      category: "AI Media Suite",
      description: "A premium suite of AI generative tools, featuring 'Oculus Text to Video' and 'Text to Image', wrapped in a dark, neon-accented UI.",
      tags: ["React", "Stable Diffusion SDXL", "Wan AI / HunyuanVideo", "API Integration"],
      caseStudy: {
        overview: "Oculus was engineered to democratize access to high-fidelity AI models. The platform seamlessly handles complex API interactions for both image and video generation pipelines.",
        architecture: [
          "Architected a dark-mode, premium UI designed to keep the focus entirely on the generated media.",
          "Integrated Stable Diffusion SDXL for the Text-to-Image engine.",
          "Integrated Wan AI and HunyuanVideo models for the Text-to-Video engine, requiring robust state management to handle 30-60 second generation cycles without freezing the UI."
        ],
        challenges: "The primary challenge was handling long-polling asynchronous requests for video generation, ensuring the user interface remained highly responsive and provided accurate loading feedback during intensive AI processing."
      }
    },
    {
      id: "culturalink",
      title: "CulturaLink",
      category: "Frontend Architecture",
      description: "A highly interactive, modern web application focused on an advanced, smooth user experience with complex micro-interactions.",
      tags: ["Tailwind CSS", "Framer Motion", "React Hot Toast", "UI/UX"],
      caseStudy: {
        overview: "CulturaLink was an exercise in pushing the boundaries of modern frontend development, moving beyond static layouts into a fluid, physics-based user experience.",
        architecture: [
          "Implemented Framer Motion for complex scroll-triggered reveals and page transitions.",
          "Built a custom, robust Tailwind CSS configuration to handle dynamic theming and spacing.",
          "Utilized React Hot Toast for non-intrusive, sleek system notifications."
        ],
        challenges: "Overcoming severe Tailwind compilation and CSS installation conflicts early in development to establish a clean, scalable styling pipeline."
      }
    },
    {
      id: "hidex",
      title: "HideX",
      category: "Mobile Application",
      description: "A highly secure media vault application engineered to protect, encrypt, and hide sensitive personal photos and videos.",
      tags: ["Mobile Dev", "Security", "Encryption", "Local Storage"],
      caseStudy: {
        overview: "Privacy is paramount. HideX was built from the ground up to ensure zero-knowledge local encryption for a user's most sensitive media.",
        architecture: [
          "Engineered a local file-system routing method to hide files from the native OS gallery.",
          "Implemented AES encryption protocols to lock down media access.",
          "Designed a stealthy, unassuming UI that masks the app's true functionality from passive observers."
        ],
        challenges: "Balancing heavy encryption/decryption times with a smooth, lag-free viewing experience when a user scrolls through large galleries of high-resolution images."
      }
    },
    {
      id: "b2b-system",
      title: "B2B Ordering System",
      category: "Full-Stack Web Platform",
      description: "A robust B2B e-commerce and inventory management architecture built for a client handling complex logic across multiple shops.",
      tags: ["System Architecture", "Inventory Logic", "Database Design", "Node.js"],
      caseStudy: {
        overview: "A massive logistical overhaul for a multi-department enterprise, digitizing their entire ordering and inventory pipeline.",
        architecture: [
          "Designed a relational database schema capable of handling concurrent orders across disparate shop locations.",
          "Built role-based access control (RBAC) so different departments see only their relevant data.",
          "Implemented real-time inventory decrementing to prevent overselling of stock."
        ],
        challenges: "Untangling the client's complex, contradictory real-world business rules and mapping them strictly into logical, bug-free database transactions."
      }
    },
    {
      id: "skycast",
      title: "SkyCast",
      category: "Web Application",
      description: "A responsive weather and travel discovery dashboard built with a bold Neubrutalism UI style.",
      tags: ["PHP", "MySQL", "HTML/CSS", "API"],
      caseStudy: {
        overview: "SkyCast breaks away from standard, boring weather apps by utilizing a striking, high-contrast Neubrutalism design language.",
        architecture: [
          "Built a custom PHP backend to process and serve API data efficiently.",
          "Designed a relational MySQL database to store user preferences and saved travel locations.",
          "Executed a strict Neubrutalism UI using raw CSS for stark borders, bold typography, and flat shadows."
        ],
        challenges: "Maintaining mobile responsiveness and visual hierarchy while strictly adhering to the rigid, blocky aesthetic of Neubrutalism."
      }
    }
  ];

export default function Projects() {
  // State to handle the modal
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: typeof projectsData[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Optional delay to clear data after animation finishes
    setTimeout(() => setSelectedProject(null), 300); 
  };

  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 py-24 md:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Selected Work
          </h2>
          <div className="mt-4 h-1 w-20 rounded-full bg-accent opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openModal(project)}
              className="glass group flex cursor-pointer flex-col justify-between rounded-2xl p-8 transition-all duration-300 hover:border-accent/40 hover:bg-white/5"
            >
              <div>
                <p className="mb-3 text-sm font-medium tracking-wider text-accent uppercase">
                  {project.category}
                </p>
                <h3 className="mb-4 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mb-8 leading-relaxed text-gray-400">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Render the Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </>
  );
}