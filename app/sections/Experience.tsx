"use client";

import { motion } from "framer-motion";
import ExperienceCard from "../components/ExperienceCard";

const experiences = [
  {
    title: "Product Manager",
    company: "CredLane · HNG Internship(HNG14), Abuja",
    date: "Mar 2026 - May 2026",
    bullets: [
      "Owned the full product roadmap for CredLane, a SaaS platform screening job-readiness candidates and linking them to employers, translating business objectives into sprint-level deliverables across multiple release cycles.",
      "Authored 19-ticket Epic 9 (Settings & Account Management - Milestone v7) covering Design, Backend, Frontend, Mobile, and QA teams, each ticket containing full user stories, acceptance criteria, API contracts, edge cases, and dependency mapping; QA sign-off gated on Day 19.",
      "Authored the complete SkillBridge Authentication Flow ticket suite (18 tickets: FE-AUTH-001 to BE-AUTH-009), specifying registration, email OTP verification, login, OAuth (Google/LinkedIn), password reset, and session management (token rotation, multi-device revocation) across frontend and backend.",
      "Authored the SkillBridge Guidance & Resource feature ticket suite (SB-FE-001 to SB-FE-003) for the post-assessment improvement flow, specifying a dynamic Guidance Report page, a reusable Resource Card component for role-specific learning resources, and conditional rendering/route-protection logic that restricts guidance to Not Ready and Emerging tier candidates.",
      "Conducted structured QA across the SkillBridge platform, producing two severity/priority-triaged bug trackers: an 18-issue Assessment Platform tracker (10 High, 3 Medium, 5 Low) and a 16-issue cross-app tracker covering Sign-Up, Settings, Profile, and Assessments.",
      "Defined user stories, acceptance criteria, and feature specifications; ran stakeholder interviews to refine the candidate screening workflow, reducing employer-linking drop-off; monitored product KPIs via Excel dashboards to prioritise 3 high-impact feature iterations.",
    ],
  },
  {
    title: "Project Manager & Lead Instructor",
    company: "TheLaunchpad.dev | INNOVER Tech",
    date: "Jan 2026 - Apr 2026",
    bullets: [
      "Designed and delivered a full 9-week curriculum covering Bash, Git, DSA, React, Python/FastAPI, and Laravel for a cohort of 18+ enrolled students, achieving a 33% completion rate.",
      "Orchestrated all project timelines, weekly lecture sessions, and 30-minute Friday office hours; produced the formal Programme Report documenting outcomes, retention analysis, and strategic recommendations for future cohorts.",
      "Architected and built both capstone projects as lead developer: a Payment & Billing System and a Healthcare Clinical Monitoring App, both presented on 30 April 2026.",
      "Led all social media marketing: designed promotional flyers and executed multi-platform campaigns across Twitter/X, Instagram, and Facebook, driving the initial 18+ student enrolment.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Employed (Remote) | INNOVER Tech",
    date: "2025 - 2026",
    bullets: [
      "Delivered Laravel Blade-templated websites for 2 client projects (Carvox and I-Am-Vocal) and the full frontend (HTML, CSS, JavaScript) for the Nationwide League web app with a Python backend developer.",
      "Handled server-side routing, MVC architecture, view templating, and API integration.",
      "Applied React.js, TypeScript, and JavaScript across 2 years of client projects; used Laravel (PHP) for backend templating and API integration across 1 year of engagements.",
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
