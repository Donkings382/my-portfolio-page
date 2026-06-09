"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[rgb(var(--muted))]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[rgb(var(--primary))] font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              The Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Engineering Mindset. <br />
              Product Vision.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 text-[rgb(var(--muted-foreground))] leading-relaxed text-lg"
          >
            <p>
              I am a results-driven{" "}
              <span className="font-bold text-[rgb(var(--foreground))] underline decoration-[rgb(var(--primary))] decoration-2 underline-offset-4">
                Technical Project Manager
              </span>{" "}
              and Computer Engineering graduate, specializing in the
              intersection of full-stack development and agile product delivery.
            </p>
            <p>
              My approach is rooted in the belief that great products are built
              at the cross-section of technical feasibility and market
              desirability. Whether I'm architecting a Laravel backend or
              roadmapping a 9-week bootcamp, my focus remains on clarity,
              scalability, and user impact.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[rgb(var(--border))]">
              <div>
                <h4 className="text-[rgb(var(--foreground))] font-bold text-3xl mb-1">
                  2+
                </h4>
                <p className="text-xs font-bold uppercase tracking-widest">
                  Years Dev Exp
                </p>
              </div>
              <div>
                <h4 className="text-[rgb(var(--foreground))] font-bold text-3xl mb-1">
                  B.Eng
                </h4>
                <p className="text-xs font-bold uppercase tracking-widest">
                  Comp Engineering
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
