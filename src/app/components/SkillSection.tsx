"use client";

import { motion } from "framer-motion";
import { Data, ProjectSkillGroups } from "../type";
import Image from "next/image";

interface SkillSectionProps {
  skills: ProjectSkillGroups;
}

export default function SkillSection({ skills }: SkillSectionProps) {
  const categories = Object.keys(skills) as (keyof ProjectSkillGroups)[];

  return (
    <section id="skill" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Skills <span className="text-gradient">& Tools</span>
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <h3 className="text-xl font-bold mb-6 text-secondary capitalize">
                {category.replace(/([A-Z])/g, " $1").trim()}
              </h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {skills[category].map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors w-24 h-24"
                  >
                    <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
                      <Image
                        src={skill.img}
                        alt={skill.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">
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
