"use client";

import { motion } from "framer-motion";
import ExperienceCard from "../components/ExperienceCard";

const experiences = [
  {
    title: "Product Manager",
    company: "HNG Internship (HNG14 Cohort, Abuja)",
    date: "Apr 2026 – Jun 2026",
    bullets: [
      "Owned the full product roadmap for CredLane, a SaaS platform screening job‑readiness candidates and linking them to employers.",
      "Defined user stories, acceptance criteria, and feature specifications; ran stakeholder interviews to refine the candidate screening workflow, reducing drop‑off in the employer‑linking pipeline.",
      "Monitored product KPIs and usage data using Excel dashboards, surfacing insights that directly prioritised 3 high‑impact feature iterations.",
      "Coordinated cross‑functional teams across design, engineering, and business development to deliver milestones on schedule.",
      "Pursued Quality Assurance and Data Analysis certifications in the same program, applying skills in data validation, analytical reporting, and product quality standards.",
    ],
  },
  {
    title: "Project Manager & Lead Instructor",
    company: "TheLaunchpad.dev",
    date: "Feb 2026 – Apr 2026",
    bullets: [
      "Designed and delivered a full 9-week curriculum covering Bash, Git, DSA, React, Python/FastAPI, and Laravel for a cohort of 18+ enrolled students.",
      "Architected and built both capstone projects as lead developer: a Payment & Billing System and a Healthcare Clinical Monitoring App.",
      "Spearheaded all social media marketing: designed promotional flyers and executed multi-platform campaigns across Twitter/X, Instagram, and Facebook.",
      "Produced the formal Program Report documenting outcomes, retention analysis, and strategic recommendations for future cohorts.",
    ],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed (Remote)",
    date: "2025 – 2026",
    bullets: [
      "Delivered Laravel Blade-templated websites for client projects (Carvox and I-Am-Vocal), handling server-side routing, MVC architecture, and view templating.",
      "Built the complete frontend (HTML, CSS, JavaScript) for the Nationwide League web application in collaboration with a Python backend developer.",
      "Applied React.js, TypeScript, and JavaScript across 2 years of client projects; used Laravel (PHP) for backend templating and API integration.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
