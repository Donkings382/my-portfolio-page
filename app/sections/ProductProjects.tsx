"use client";

import { motion } from "framer-motion";

const ProductProjects = () => {
  return (
    <section
      id="product-projects"
      className="py-24 px-6 bg-[#050505] border-t border-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-blue-500 font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            Product Management
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Product Work & Deliverables
          </h2>
          <p className="text-gray-400 max-w-2xl leading-relaxed mb-12">
            Case studies from HNG i14 and independent product management work
            focusing on strategic roadmapping and operational ticket
            structuring.
          </p>

          <h3 className="text-xl font-bold text-white/20 uppercase tracking-[0.3em]">
            Case Studies
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Stage 7: RICE Prioritization */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0A0A0A] border border-gray-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors duration-300"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-blue-500 text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 px-2 py-1 rounded">
                  Stage 7 · RICE Prioritization
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">
                  CredLane - Roadmap Prioritization
                </h3>
              </div>
              <div className="bg-blue-600/20 text-blue-500 px-3 py-1 rounded-full text-sm font-bold">
                10/10
              </div>
            </div>

            <p className="text-gray-400 mb-8 leading-relaxed text-sm">
              Inherited a fragmented backlog for CredLane. Used the RICE
              framework to objectively prioritize features for the next release
              cycle, focusing on reducing employer-linking drop-off and
              maximizing candidate verification signals.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-left text-xs text-gray-400">
                <thead className="border-b border-gray-800 text-gray-500 uppercase tracking-tighter">
                  <tr>
                    <th className="py-3 pr-4 font-medium">Backlog Item</th>
                    <th className="py-3 px-4 text-center font-medium">Pts</th>
                    <th className="py-3 px-4 text-center font-medium">RICE</th>
                    <th className="py-3 pl-4 text-right font-medium">
                      Decision
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <tr>
                    <td className="py-4 pr-4 text-white font-medium">
                      Assessment Scoring Engine
                    </td>
                    <td className="py-4 px-4 text-center">8</td>
                    <td className="py-4 px-4 text-center">3.85</td>
                    <td className="py-4 pl-4 text-right text-green-500 font-bold">
                      BUILD
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 text-white font-medium">
                      Candidate Screening Flow
                    </td>
                    <td className="py-4 px-4 text-center">6</td>
                    <td className="py-4 px-4 text-center">2.90</td>
                    <td className="py-4 pl-4 text-right text-green-500 font-bold">
                      BUILD
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 text-white font-medium">
                      AI Profile Optimizer
                    </td>
                    <td className="py-4 px-4 text-center">9</td>
                    <td className="py-4 px-4 text-center">1.10</td>
                    <td className="py-4 pl-4 text-right text-red-500 font-bold">
                      CUT
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 text-white font-medium">
                      Social Referral System
                    </td>
                    <td className="py-4 px-4 text-center">4</td>
                    <td className="py-4 px-4 text-center">0.75</td>
                    <td className="py-4 pl-4 text-right text-red-500 font-bold">
                      CUT
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center mb-8">
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">14/20</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Points Committed
                </div>
              </div>
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">6 pts</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Reserved for QA
                </div>
              </div>
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">3</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Stakeholders
                </div>
              </div>
            </div>

            <a
              href="https://docs.google.com/document/d/1aUzc-mj9rTZNz-A6iDYi2qq-kYuLJ5fSfUEWAfBdS8I/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors duration-300"
            >
              View MVP PRD
            </a>
          </motion.div>

          {/* Stage 6B: Ticket Structuring */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0A0A0A] border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors duration-300"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-purple-500 text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 px-2 py-1 rounded">
                  Stage 6B · Ticket Structuring
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">
                  CredLane - Epic 9 Ticket Suite
                </h3>
              </div>
              <div className="bg-purple-600/20 text-purple-500 px-3 py-1 rounded-full text-sm font-bold">
                9.5/10
              </div>
            </div>

            <p className="text-gray-400 mb-8 leading-relaxed text-sm">
              Owned execution planning for the Settings & Account Management
              milestone. Authored 19 execution-ready tickets covering Design,
              Backend, Frontend, Mobile, and QA teams.
            </p>

            <div className="grid grid-cols-1 gap-3 mb-8">
              <div className="bg-[#111] p-3 rounded-lg border border-gray-800 flex items-center gap-4">
                <span className="bg-blue-600/20 text-blue-500 text-[9px] font-bold px-2 py-1 rounded uppercase min-w-[65px] text-center">
                  Backend
                </span>
                <span className="text-xs text-gray-300">
                  Multi-device session management & token rotation
                </span>
              </div>
              <div className="bg-[#111] p-3 rounded-lg border border-gray-800 flex items-center gap-4">
                <span className="bg-blue-600/20 text-blue-500 text-[9px] font-bold px-2 py-1 rounded uppercase min-w-[65px] text-center">
                  Backend
                </span>
                <span className="text-xs text-gray-300">
                  Auth Flow: Registration, OTP & OAuth integration
                </span>
              </div>
              <div className="bg-[#111] p-3 rounded-lg border border-gray-800 flex items-center gap-4">
                <span className="bg-purple-600/20 text-purple-500 text-[9px] font-bold px-2 py-1 rounded uppercase min-w-[65px] text-center">
                  Frontend
                </span>
                <span className="text-xs text-gray-300">
                  Responsive Settings Dashboard & Profile Editor
                </span>
              </div>
              <div className="bg-[#111] p-3 rounded-lg border border-gray-800 flex items-center gap-4">
                <span className="bg-green-600/20 text-green-500 text-[9px] font-bold px-2 py-1 rounded uppercase min-w-[65px] text-center">
                  QA
                </span>
                <span className="text-xs text-gray-300">
                  Structured bug tracker with 18 identified issues
                </span>
              </div>
              <div className="text-center text-[10px] text-gray-500 mt-2 italic">
                + 15 more tickets with acceptance criteria, dependencies, and
                edge cases
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center mb-8">
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">19</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Total Tickets
                </div>
              </div>
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">4</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Teams Involved
                </div>
              </div>
              <div className="bg-[#111] p-4 rounded-xl border border-gray-800/50">
                <div className="text-xl font-bold text-white mb-1">Yes</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Jira Ready
                </div>
              </div>
            </div>

            <a
              href="https://docs.google.com/spreadsheets/d/14_IhFRDqaHd8DUcHk22Vp8go52XYRBQC73_PvJP5iv0/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors duration-300"
            >
              View Ticket Sheet
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductProjects;
