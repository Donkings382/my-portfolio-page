"use client";

import { motion } from "framer-motion";
import { LuDownload, LuArrowRight } from "react-icons/lu";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24 md:py-32 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Side: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            {/* Subtle glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[rgb(var(--primary))] to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-[#111111] shadow-2xl">
              <Image
                src="/images/Headshot_in_suit.jpeg"
                alt="Don Kings Ize-Iyamu"
                width={400}
                height={400}
                className="object-cover object-[center_20%] w-full h-full grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="order-1 lg:order-2 text-center lg:text-left"
        >
          <motion.h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[0.95] tracking-tighter text-white mb-6">
            Don Kings <br />
            Ize-Iyamu
          </motion.h1>

          <motion.p className="text-xl md:text-2xl font-semibold text-[rgb(var(--primary))] mb-8 tracking-tight">
            Product Manager & Full-Stack Developer
          </motion.p>

          <motion.p className="text-lg text-gray-400 max-w-lg mb-12 leading-relaxed mx-auto lg:mx-0">
            Computer Engineering graduate with a passion for building intuitive
            digital products. I bridge technical excellence with strategic
            product delivery.
          </motion.p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-[rgb(var(--primary))] text-black font-bold rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              View My Projects <LuArrowRight size={20} />
            </a>
            <a
              href="/pdf/Don_Kings_IzeIyamu_CV_FullStack_Developer.pdf"
              download
              className="w-full sm:w-auto px-6 py-4 border border-white/20 text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-white/5 transition-colors text-sm"
            >
              Fullstack Resume <LuDownload size={18} />
            </a>
            <a
              href="/pdf/Don_Kings_IzeIyamu_CV_Product_Manager.pdf"
              download
              className="w-full sm:w-auto px-6 py-4 border border-white/20 text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-white/5 transition-colors text-sm"
            >
              Product Resume <LuDownload size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
