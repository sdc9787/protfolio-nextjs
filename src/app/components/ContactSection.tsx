"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 max-w-2xl mx-auto relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let&apos;s Work <span className="text-gradient">Together</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              새로운 프로젝트나 협업 제안은 언제나 환영합니다. <br />
              함께 멋진 웹 경험을 만들어가고 싶습니다.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:sfc9787@gmail.com"
                className="px-8 py-3 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold transition-colors flex items-center gap-2"
              >
                <i className="xi-mail text-xl" />
                <span>Send Email</span>
              </a>
              <a
                href="https://github.com/sdc9787"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors flex items-center gap-2 backdrop-blur-sm"
              >
                <i className="xi-github text-xl" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
