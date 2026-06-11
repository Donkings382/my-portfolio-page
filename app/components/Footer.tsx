"use client";

import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Social Links */}
        <div className="flex space-x-6 mb-8">
          <a
            href="https://github.com/Donkings382"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300 shadow-sm"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://linkedin.com/in/donkings-ize-iyamu-59b205372"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300 shadow-sm"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={22} />
          </a>
          <a
            href="mailto:donkings.izeiyamu@gmail.com"
            className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300 shadow-sm"
            aria-label="Email"
          >
            <HiOutlineMail size={22} />
          </a>
        </div>

        {/* Text Content */}
        <div className="text-center space-y-4">
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            &copy; {currentYear} Don Kings Ize-Iyamu. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 max-w-md">
            Built with{" "}
            <span className="text-blue-600 dark:text-blue-400">Next.js</span> +{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Tailwind CSS
            </span>{" "}
            +{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Framer Motion
            </span>
            .
          </p>
        </div>

        {/* Navigation Shortcut */}
        <div className="mt-8 flex space-x-6 text-sm font-medium text-gray-500 dark:text-gray-400">
          <Link href="#about" className="hover:text-blue-600 transition-colors">
            About me
          </Link>
          <Link
            href="#projects"
            className="hover:text-blue-600 transition-colors"
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className="hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
