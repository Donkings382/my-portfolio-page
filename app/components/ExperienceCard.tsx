"use client";

import { motion } from "framer-motion";

interface ExperienceCardProps {
  title: string;
  company: string;
  date: string;
  bullets: string[];
  index: number;
}

export default function ExperienceCard({
  title,
  company,
  date,
  bullets,
  index,
}: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-10 pb-16 last:pb-0 border-l border-[rgb(var(--border))]"
    >
      {/* Timeline Dot */}
      <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-[rgb(var(--primary))] shadow-[0_0_15px_rgba(20,184,166,0.5)]"></div>

      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="flex-grow">
          <span className="text-[10px] font-bold text-[rgb(var(--primary))] uppercase tracking-[0.2em] mb-2 block">
            {date}
          </span>
          <h3 className="text-2xl font-bold mb-1">{title}</h3>
          <p className="text-[rgb(var(--muted-foreground))] font-semibold text-lg mb-6">
            {company}
          </p>

          <ul className="space-y-4">
            {bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="text-[rgb(var(--muted-foreground))] text-sm leading-relaxed flex items-start gap-3"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(var(--border))] shrink-0"></span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
