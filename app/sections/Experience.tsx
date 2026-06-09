"use client";

import { motion } from "framer-motion";
import ExperienceCard from "../components/ExperienceCard";

const experiences = [
  {
    title: "Project Manager & Lead Instructor",
    company: "TheLaunchpad.dev",
    date: "Feb 2026 – Apr 2026",
    bullets: [
      "Led a cohort of 18+ students, achieving 33% project completion rate – above industry average.",
      "Guided 6 students to graduation, producing 2 capstone projects deployed to production.",
      "Designed curriculum bridging product management and full-stack development.",
    ],
  },
  {
    title: "Full-Stack Developer (Contract)",
    company: "CredLane",
    date: "2024 – 2025",
    bullets: [
      "Developed and maintained scalable web applications using React and Laravel.",
      "Optimized database queries and API endpoints for improved system performance.",
      "Collaborated with cross-functional teams to deliver feature-rich fintech solutions.",
    ],
  },
  {
    title: "Project Management Intern",
    company: "Innovertech.ng",
    date: "2023 – 2024",
    bullets: [
      "Assisted in product roadmapping and stakeholder communication for digital products.",
      "Utilized Figma for UI/UX prototyping and research to streamline development workflows.",
      "Managed project documentation and delivery timelines for multiple client projects.",
    ],
  },
  {
    title: "HNG Internship (Full-Stack)",
    company: "HNG",
    date: "2023",
    bullets: [
      "Participated in a high-intensity remote internship, building production-ready features.",
      "Collaborated with large engineering teams using Git/GitHub for version control.",
      "Solved complex algorithmic challenges and implemented responsive UI components.",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Self-Employed",
    date: "2022 – Present",
    bullets: [
      "Built custom websites and web applications for small businesses and individuals.",
      "Managed end-to-end project lifecycles from requirements gathering to deployment.",
      "Provided technical consultation on SEO, hosting, and digital marketing strategies.",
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
