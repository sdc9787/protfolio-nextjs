import { Project, SkillItem } from "../type";
import Link from "next/link";

interface ProjectProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

export default function ProjectSection({ projects, onProjectClick }: ProjectProps) {
  return (
    <section id="project" data-aos="fade-up" className="w-full h-full max-w-4xl flex flex-col gap-6 sm:gap-8 md:gap-10 mb-16 sm:mb-20 md:mb-24">
      <h2 className="h-full text-xl sm:text-2xl md:text-3xl font-bold relative pb-1 sm:pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 sm:after:w-14 md:after:w-16 after:h-1 after:bg-blue-500 after:rounded">Projects</h2>
      {projects.map((project) => (
        <div key={project.title} className="h-full bg-card-bg rounded-xl p-3 sm:p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          <div className="col-span-2 flex flex-col gap-1 sm:gap-1.5 md:gap-2">
            <div className="flex gap-2 justify-start items-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mr-2 sm:mr-2.5 md:mr-3">{project.title}</h3>
              <Link href={project.github} target="_blank" rel="noopener noreferrer">
                <i className="xi-github xi-x cursor-pointer transition-all hover:text-blue-400 text-sm sm:text-base md:text-lg"></i>
              </Link>
              {project.link && (
                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                  <i className="xi-external-link xi-x cursor-pointer transition-all hover:text-blue-400 text-sm sm:text-base md:text-lg"></i>
                </Link>
              )}
            </div>
            {!project.link && <p className="text-xs sm:text-sm text-red-400">※ 현재는 운영하지 않는 사이트입니다.</p>}
          </div>

          <div className="h-full col-start-1 col-end-3 flex gap-3 sm:gap-3.5 md:gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-700">{/*프로젝트 이미지 */}</div>
          <p className="col-span-2 text-xs sm:text-sm md:text-base text-gray-300 break-keep leading-relaxed">{project.content}</p>

          <div className="mt-1 sm:mt-1.5 md:mt-2 col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
              {Object.entries(project.skills).map(([category, skillList]) => (
                <div key={category} className="flex flex-col gap-2 sm:gap-2.5 md:gap-3">
                  <h5 className="text-sm sm:text-base md:text-lg font-bold">{category}</h5>
                  <div className="flex flex-wrap gap-3 sm:gap-3.5 md:gap-4">
                    {skillList.map((skill: SkillItem) => (
                      <div key={skill.name} className="flex flex-col items-center gap-0.5 sm:gap-0.75 md:gap-1">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-10 flex items-center justify-center bg-card-bg/70 p-1 sm:p-1.25 md:p-1.5">
                          <img src={skill.img} alt={skill.name} className="rounded-md h-full" />
                        </div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-gray-300">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-start-1 col-end-3 flex justify-center items-center mt-2 sm:mt-3 md:mt-4">
            <button onClick={() => onProjectClick(project)} className="cursor-pointer bg-blue-400 hover:bg-blue-500 transition-all w-full h-full py-1.5 sm:py-2 md:py-2.5 rounded-lg text-white font-semibold text-sm sm:text-base md:text-lg">
              상세보기
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
