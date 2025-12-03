"use client";

import { motion } from "framer-motion";
import { Data } from "../type";

interface AboutSectionProps {
  aboutMe: Data["aboutMe"];
}

export default function AboutSection({ aboutMe }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutMe.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold mb-4 text-primary">{item.title}</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                {item.content.map((text, i) => (
                  <p key={i}>
                    {text.split(new RegExp(`(${item.bold.join("|")})`, "g")).map((part, j) =>
                      item.bold.includes(part) ? (
                        <span key={j} className="text-white font-semibold">
                          {part}
                        </span>
                      ) : (
                        part
                      )
                    )}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
