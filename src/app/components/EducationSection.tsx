"use client";

import { motion } from "framer-motion";
import { education } from "../type";

interface EducationSectionProps {
  education: education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Education <span className="text-gradient">& Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
              
              {/* Timeline Dot */}
              <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-primary md:left-1/2 md:-translate-x-1" />

              <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"}`}>
                <div className="glass-card p-6 relative">
                  <span className="text-sm text-primary font-mono mb-2 block">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{item.subtitle}</p>
                  <ul className="space-y-2">
                    {item.content.map((desc, i) => (
                      <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-500 shrink-0" />
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
