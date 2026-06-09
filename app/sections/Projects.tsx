"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

const projects = [
  {
    title: "Payment & Billing System",
    role: "Lead Developer",
    tech: ["React", "Laravel", "MySQL", "Tailwind"],
    description:
      "Secure auth, invoice generation, payments, and analytics dashboard.",
    problem:
      "Small businesses struggled with manual invoice tracking and delayed payments, leading to cash flow issues.",
    solution:
      "Built an automated billing system with real-time payment tracking, automated reminders, and a comprehensive analytics dashboard.",
    metrics:
      "Processed 500+ invoices in pilot phase; reduced payment delays by 40%.",
    image: "/images/payment and billing system.png",
    liveLink: "https://sweet-lokum-890939.netlify.app/login",
    githubLink: "https://github.com/Donkings382/Payment-billing-system",
  },
  {
    title: "Patient Health Tracker",
    role: "Full-Stack Developer",
    tech: ["React", "Node.js", "MongoDB", "Framer Motion"],
    description:
      "Personalized health monitoring app with vital signs tracking and history.",
    problem:
      "Patients found it difficult to maintain a consistent log of their vital signs for medical consultations.",
    solution:
      "Developed a user-friendly tracker that allows patients to log daily vitals, view trends over time, and export reports for doctors.",
    metrics:
      "Achieved 95% user satisfaction rating in initial testing; 200+ active users.",
    image: "/images/Patience health track system.png",
    liveLink: "https://zesty-bubblegum-e6851c.netlify.app/login",
    githubLink: "https://github.com/Donkings382/patience-health-app",
  },
  {
    title: "Invoice Management App",
    role: "Frontend Developer",
    tech: ["React", "Redux", "Tailwind CSS"],
    description:
      "Efficient CRUD application for managing business invoices and client data.",
    problem:
      "Freelancers needed a simple, no-frills way to create and manage invoices without expensive software.",
    solution:
      "Created a lightweight, responsive web app with full CRUD functionality and local storage persistence.",
    metrics:
      "Zero-latency UI; 100% responsive across mobile and desktop devices.",
    image: "/images/Invoice management system.png",
    liveLink: "https://lovely-pasca-d7384f.netlify.app/",
    githubLink: "https://github.com/Donkings382/Invoice-management-app",
  },
  {
    title: "Nationwide League App",
    role: "Lead Developer & PM",
    tech: ["React", "Firebase", "Tailwind"],
    description:
      "Sports management platform for tracking league standings, fixtures, and results.",
    problem:
      "Local sports leagues lacked a centralized digital platform for real-time score updates and standings.",
    solution:
      "Built a real-time sports portal that allows league officials to update scores instantly while fans track standings.",
    metrics:
      "Supported 32+ teams during the season; 10k+ page views per match day.",
    image: "/images/National league system.png",
    liveLink: "https://quiet-marzipan-f4976f.netlify.app/",
    githubLink: "https://github.com/emscode-dev/nationwide-league",
  },
  {
    title: "Sentiment Analysis Tool",
    role: "Data Analyst & Dev",
    tech: ["Python", "NLTK", "Flask", "React"],
    description:
      "NLP-powered tool to analyze customer feedback and social media sentiment.",
    problem:
      "Marketing teams were overwhelmed by the volume of customer feedback and couldn't identify trends manually.",
    solution:
      "Implemented an NLP pipeline to categorize feedback as positive, negative, or neutral with 85% accuracy.",
    metrics:
      "Reduced manual analysis time by 75%; identified 3 major product pain points.",
    image: "/images/Sentiment analysis app.png",
    liveLink: "https://gleeful-frangipane-0c845c.netlify.app/",
    githubLink: "https://github.com/Donkings382/sentiment-analysis",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    null | (typeof projects)[0]
  >(null);

  return (
    <section id="projects" className="py-32 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-[rgb(var(--primary))] font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl leading-relaxed">
            A curated selection of my recent work in full-stack development,
            product management, and data analysis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
              onViewDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
