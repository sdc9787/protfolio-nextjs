"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../type";
import Image from "next/image";

interface ProjectSectionProps {
  projects: Project[];
}

export default function ProjectSection({ projects }: ProjectSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section id="project" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card overflow-hidden group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={`/project-img/${project.imgUrl}/1.webp`}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold px-4 py-2 rounded-full border border-white/30 backdrop-blur-sm">
                    View Details
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                  {project.content}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.Frontend.slice(0, 3).map((skill) => (
                    <span
                      key={skill.name}
                      className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300"
                    >
                      {skill.name}
                    </span>
                  ))}
                  {project.skills.Frontend.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300">
                      +{project.skills.Frontend.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1a1a1a] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 md:h-80 w-full">
                <Image
                  src={`/project-img/${selectedProject.imgUrl}/1.webp`}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{selectedProject.title}</h2>
                    <p className="text-gray-400 mb-2">{selectedProject.period}</p>
                    <p className="text-gray-300">{selectedProject.content}</p>
                  </div>
                  <div className="flex gap-3">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors flex items-center gap-2"
                      >
                        <i className="xi-github text-xl" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/80 transition-colors flex items-center gap-2"
                      >
                        <i className="xi-external-link text-xl" />
                        <span>Link</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-3 text-blue-400 flex items-center gap-2">
                      <i className="xi-flag" /> 목표
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.projectGoal}
                    </p>
                  </div>

                  <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-3 text-green-400 flex items-center gap-2">
                      <i className="xi-paper-o" /> 개요
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.projectOverview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-card p-6">
                      <h3 className="text-xl font-bold mb-3 text-purple-400 flex items-center gap-2">
                        <i className="xi-list-dot" /> 주요 기능
                      </h3>
                      <ul className="space-y-2 text-gray-300">
                        {selectedProject.projectFunction.map((func, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span>{func}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="glass-card p-6">
                      <h3 className="text-xl font-bold mb-3 text-pink-400 flex items-center gap-2">
                        <i className="xi-code" /> 기술 스택
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {Object.values(selectedProject.skills)
                          .flat()
                          .map((skill, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-full bg-white/5 text-sm text-gray-300 border border-white/10 hover:border-pink-400/50 transition-colors"
                            >
                              {skill.name}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>

                  {selectedProject.detailContent && selectedProject.detailContent.length > 0 && (
                    <div className="glass-card p-6">
                      <h3 className="text-xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
                        <i className="xi-library-books-o" /> 구현 상세
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedProject.detailContent.map((detail, i) => (
                          <div key={i} className="bg-white/5 p-4 rounded-xl">
                            <h4 className="font-bold text-lg mb-2 text-yellow-400/90">
                              {detail.title}
                            </h4>
                            <ul className="space-y-2 text-gray-300 text-sm">
                              {detail.content.map((text, j) => (
                                <li key={j} className="flex items-start gap-2">
                                  <span className="text-white/20 mt-1.5 text-[10px]">●</span>
                                  <span>{text}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.troubleshooting.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold mb-4 text-red-400 flex items-center gap-2">
                        <i className="xi-wrench" /> 트러블 슈팅
                      </h3>
                      <div className="space-y-4">
                        {selectedProject.troubleshooting.map((item, i) => (
                          <div key={i} className="glass-card p-6 border-l-4 border-l-red-400">
                            <h4 className="font-bold text-lg mb-4 text-red-400">
                              {item.title}
                            </h4>
                            <div className="space-y-4">
                              <div className="bg-white/5 p-4 rounded-lg">
                                <p className="text-sm text-gray-400 font-semibold mb-1 flex items-center gap-2">
                                  <i className="xi-help-o text-red-400" /> 문제
                                </p>
                                <p className="text-gray-200">{item.problem}</p>
                              </div>
                              <div className="bg-white/5 p-4 rounded-lg">
                                <p className="text-sm text-gray-400 font-semibold mb-1 flex items-center gap-2">
                                  <i className="xi-search text-yellow-400" /> 원인
                                </p>
                                <p className="text-gray-200">{item.cause}</p>
                              </div>
                              <div className="bg-white/5 p-4 rounded-lg">
                                <p className="text-sm text-gray-400 font-semibold mb-1 flex items-center gap-2">
                                  <i className="xi-check-circle-o text-green-400" /> 해결
                                </p>
                                <p className="text-gray-200">{item.solution}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {typeof selectedProject.img === "number" && (
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4 text-teal-400 flex items-center gap-2">
                      <i className="xi-image" /> 이미지
                    </h3>
                    <div
                      className={`grid gap-4 ${
                        selectedProject.isVertical
                          ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                          : "grid-cols-1 md:grid-cols-2"
                      }`}
                    >
                      {Array.from({ length: selectedProject.img }, (_, i) => i + 1).map(
                        (num) => (
                          <div
                            key={num}
                            className={`relative w-full rounded-xl overflow-hidden border border-white/10 ${
                              selectedProject.isVertical
                                ? "aspect-[9/19.5]"
                                : "aspect-video"
                            }`}
                          >
                            <Image
                              src={`/project-img/${selectedProject.imgUrl}/${num}.webp`}
                              alt={`${selectedProject.title} screenshot ${num}`}
                              fill
                              className="object-cover hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
