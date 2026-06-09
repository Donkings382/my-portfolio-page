"use client";

import { motion } from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiTypescript,
  SiLaravel,
  SiFigma,
  SiTailwindcss,
  SiPostgresql,
  SiNextdotjs,
} from "react-icons/si";
import {
  LuLayoutList,
  LuClipboardCheck,
  LuSearch,
  LuChartBar,
  LuDatabase,
  LuGlobe,
  LuFileSpreadsheet,
} from "react-icons/lu";

const skillGroups = [
  {
    title: "Product & Project",
    skills: [
      {
        name: "Agile & Scrum",
        icon: <LuClipboardCheck />,
      },
      {
        name: "Roadmapping",
        icon: <LuChartBar />,
      },
      {
        name: "Stakeholders",
        icon: <LuLayoutList />,
      },
      { name: "Research", icon: <LuSearch /> },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React.js",
        icon: <SiReact />,
      },
      { name: "TypeScript", icon: <SiTypescript /> },
      {
        name: "Next.js",
        icon: <SiNextdotjs />,
      },
      {
        name: "Tailwind",
        icon: <SiTailwindcss />,
      },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { name: "Laravel", icon: <SiLaravel /> },
      { name: "Excel", icon: <LuFileSpreadsheet /> },
      {
        name: "Data Analysis",
        icon: <LuChartBar />,
      },
      {
        name: "Architecture",
        icon: <LuDatabase />,
      },
    ],
  },
  {
    title: "Digital & Tools",
    skills: [
      { name: "Social Media", icon: <LuGlobe /> },
      {
        name: "Content Strategy",
        icon: <LuLayoutList />,
      },
      { name: "Git / Bash", icon: <SiJavascript /> },
      {
        name: "Graphic Design",
        icon: <SiFigma />,
      },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[rgb(var(--background))]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-[rgb(var(--primary))] font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technical Stack
          </h2>
          <p className="text-[rgb(var(--muted-foreground))] max-w-xl leading-relaxed">
            A specialized toolkit focused on building high-performance
            applications and managing technical product lifecycles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="glass-card"
            >
              <h3 className="text-sm font-bold uppercase tracking-widest text-[rgb(var(--primary))] mb-8">
                {group.title}
              </h3>
              <div className="space-y-6">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 group cursor-default"
                  >
                    <div className="text-xl text-[rgb(var(--muted-foreground))] group-hover:text-[rgb(var(--primary))] transition-colors duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-medium text-[rgb(var(--muted-foreground))] group-hover:text-[rgb(var(--foreground))] transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
