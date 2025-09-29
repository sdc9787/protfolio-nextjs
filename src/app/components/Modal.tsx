import { Project, SkillItem } from "../type";

interface ModalProps {
  selectedProject: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const Modal = ({ selectedProject, isOpen, onClose }: ModalProps) => {
  return (
    <>
      {isOpen ? (
        <div onMouseDown={onClose} className="z-60 fixed inset-0 flex justify-center items-center bg-black/40 transition-all">
          <div onMouseDown={(e) => e.stopPropagation()} className="shadow-2xl">
            {selectedProject && (
              <div className="bg-dark-bg rounded-xl p-3 sm:p-4 md:p-6 lg:p-8 max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto">
                <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 relative">
                  <button onClick={onClose} className="absolute -top-2 -right-2 text-gray-300 hover:text-white transition-colors duration-200 bg-gray-700 hover:bg-gray-600 rounded-full p-1.5 sm:p-2">
                    <i className="xi-close xi-x text-sm sm:text-base md:text-lg"></i>
                  </button>

                  <div className="flex justify-start items-center gap-3 sm:gap-3.5 md:gap-4 border-b border-gray-700 pb-3 sm:pb-3.5 md:pb-4">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold">{selectedProject.title}</h2>
                    <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-all">
                        <i className="xi-github xi-x text-sm sm:text-base md:text-lg"></i>
                      </a>
                      {selectedProject.link && (
                        <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-all">
                          <i className="xi-external-link xi-x text-sm sm:text-base md:text-lg"></i>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4">
                    <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <i className="xi-time-o text-sm sm:text-base md:text-lg"></i>
                      <span className="text-xs sm:text-sm md:text-base text-gray-300">{selectedProject.period}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <i className="xi-user-o text-sm sm:text-base md:text-lg"></i>
                      <span className="text-xs sm:text-sm md:text-base text-gray-300">{selectedProject.team}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
                      <i className="xi-cog text-sm sm:text-base md:text-lg"></i>
                      <span className="text-xs sm:text-sm md:text-base text-gray-300">{selectedProject.role}</span>
                    </div>
                  </div>

                  <div className="bg-card-bg rounded-lg p-3 sm:p-3.5 md:p-4">
                    <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">{selectedProject.content}</p>
                  </div>

                  <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold">프로젝트 개요 및 기능</h3>
                    <div className="bg-card-bg rounded-lg p-3 sm:p-3.5 md:p-4">
                      <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">{selectedProject.projectOverview.content}</p>
                      <ul className="list-disc list-inside text-gray-300 mt-1.5 sm:mt-2">
                        {selectedProject.projectOverview.contentDetail.map((item: string, index: number) => (
                          <li key={index} className="mb-0.5 sm:mb-0.75 md:mb-1 text-xs sm:text-sm md:text-base">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold">프로젝트 상세</h3>
                    {Array.isArray(selectedProject.detailContent) &&
                      selectedProject.detailContent.map((detail: any, index: number) => (
                        <div key={index} className="bg-card-bg rounded-lg p-3 sm:p-3.5 md:p-4">
                          <h4 className="text-sm sm:text-base md:text-lg font-bold text-gray-200 mb-2 sm:mb-2.5 md:mb-3">{detail.title}</h4>
                          <ul className="list-disc list-inside text-gray-300">
                            {detail.content.map((item: string, itemIndex: number) => (
                              <li key={itemIndex} className="mb-0.5 sm:mb-0.75 md:mb-1 text-xs sm:text-sm md:text-base">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold">사용 기술</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5 md:gap-4">
                      {Object.entries(selectedProject.skills).map(([category, skillList]) => (
                        <div key={category} className="bg-card-bg rounded-lg p-3 sm:p-3.5 md:p-4">
                          <h4 className="text-sm sm:text-base md:text-lg font-bold mb-2 sm:mb-2.5 md:mb-3">{category}</h4>
                          <div className="flex flex-wrap gap-2 sm:gap-2.5 md:gap-3">
                            {skillList.map((skill: SkillItem) => (
                              <div key={skill.name} className="flex flex-col items-center gap-1 sm:gap-1.5 md:gap-2">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md p-1.5 sm:p-1.75 md:p-2 flex items-center justify-center">
                                  <img src={skill.img} alt={skill.name} className="rounded-md" />
                                </div>
                                <span className="text-[10px] sm:text-xs text-gray-300">{skill.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};
