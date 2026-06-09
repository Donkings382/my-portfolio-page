"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  LuX,
  LuExternalLink,
  LuGithub,
  LuTarget,
  LuUser,
  LuLightbulb,
  LuTrendingUp,
} from "react-icons/lu";

interface Project {
  title: string;
  role: string;
  description: string;
  problem?: string;
  solution?: string;
  metrics?: string;
  image: string;
  tech: string[];
  liveLink?: string;
  githubLink?: string;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (project) {
      setSrc(project.image);
    }
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-3xl shadow-2xl flex flex-col md:flex-row"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 transition-colors z-20"
          >
            <LuX size={20} />
          </button>

          {/* Left: Image & Quick Links */}
          <div className="md:w-2/5 h-64 md:h-auto relative bg-gray-100 dark:bg-gray-800 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800">
            {src && (
              <Image
                src={src}
                alt={project.title}
                fill
                className="object-cover"
                onError={() => {
                  setSrc(
                    `https://via.placeholder.com/600x800?text=${project.title}`,
                  );
                }}
              />
            )}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-500/30"
                >
                  Live Demo <LuExternalLink size={18} />
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur hover:bg-white dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-bold transition-all border border-gray-200 dark:border-gray-700"
                >
                  Source Code <LuGithub size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Right: Detailed Case Study */}
          <div className="md:w-3/5 p-8 md:p-12">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            <h2 className="text-4xl font-bold mb-8">{project.title}</h2>

            <div className="grid gap-8">
              {/* Role */}
              <div className="flex gap-4">
                <div className="mt-1 text-blue-600 dark:text-blue-400">
                  <LuUser size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-sm mb-1">
                    My Role
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {project.role}
                  </p>
                </div>
              </div>

              {/* Problem */}
              {project.problem && (
                <div className="flex gap-4">
                  <div className="mt-1 text-red-500">
                    <LuTarget size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-sm mb-1">
                      The Problem
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {project.problem}
                    </p>
                  </div>
                </div>
              )}

              {/* Solution */}
              {project.solution && (
                <div className="flex gap-4">
                  <div className="mt-1 text-green-500">
                    <LuLightbulb size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-sm mb-1">
                      The Solution
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {project.solution}
                    </p>
                  </div>
                </div>
              )}

              {/* Metrics */}
              {project.metrics && (
                <div className="flex gap-4">
                  <div className="mt-1 text-purple-500">
                    <LuTrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-sm mb-1">
                      Results & Metrics
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      {project.metrics}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
