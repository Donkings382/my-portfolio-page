"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveLink?: string;
  githubLink?: string;
  onViewDetails: () => void;
}

export default function ProjectCard({
  title,
  description,
  image,
  tech,
  onViewDetails,
}: ProjectCardProps) {
  const [src, setSrc] = useState(image);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-[#111111] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[rgb(var(--primary))/30] hover:shadow-[0_0_30px_rgba(20,184,166,0.1)]"
    >
      {/* Project Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          onError={() => {
            setSrc(`https://via.placeholder.com/600x400?text=${title}`);
          }}
        />
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60" />
      </div>

      {/* Content Area */}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-[rgb(var(--primary))/10] text-[rgb(var(--primary))] rounded-md border border-[rgb(var(--primary))/20]"
            >
              {t}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[rgb(var(--primary))] transition-colors">
          {title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-6">
          {description}
        </p>

        {/* Subtle Button - Appears/Slides up on hover or always visible on mobile */}
        <button
          onClick={onViewDetails}
          className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-widest md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-300"
        >
          View Case Study{" "}
          <LuArrowUpRight size={18} className="text-[rgb(var(--primary))]" />
        </button>
      </div>

      {/* Accent Corner Glow */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-[rgb(var(--primary))] opacity-0 group-hover:opacity-10 blur-[40px] transition-opacity duration-500" />
    </motion.div>
  );
}
