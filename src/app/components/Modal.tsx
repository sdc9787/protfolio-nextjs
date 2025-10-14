import { Project, SkillItem } from "../type";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

interface ModalProps {
  selectedProject: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const Modal = ({ selectedProject, isOpen, onClose }: ModalProps) => {
  const [imageOrientations, setImageOrientations] = useState<{ [key: number]: "portrait" | "landscape" }>({});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 모달이 열렸을 때 body 스크롤 방지
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // 클린업
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // 이미지 확대 모달이 열렸을 때도 스크롤 방지
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else if (!isOpen) {
      document.body.style.overflow = "unset";
    }

    return () => {
      if (!isOpen) {
        document.body.style.overflow = "unset";
      }
    };
  }, [selectedImage, isOpen]);

  const handleImageLoad = (index: number, event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    const orientation = img.naturalWidth > img.naturalHeight ? "landscape" : "portrait";
    setImageOrientations((prev) => ({ ...prev, [index]: orientation }));
  };

  const openImageModal = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      {isOpen ? (
        <div onMouseDown={onClose} className="z-60 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-sm transition-all">
          <div onMouseDown={(e) => e.stopPropagation()} className="shadow-2xl w-[95vw] sm:w-[85vw] md:w-[75vw] lg:w-[65vw] max-w-5xl">
            {selectedProject && (
              <div className="bg-dark-bg rounded-2xl overflow-hidden max-h-[95vh] flex flex-col">
                {/* 헤더 */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 sm:p-6 relative">
                  <button onClick={onClose} className="absolute top-3 right-3 text-white hover:text-gray-200 transition-colors duration-200 bg-black/20 hover:bg-black/30 rounded-full p-2">
                    <i className="xi-close xi-x text-lg sm:text-xl"></i>
                  </button>

                  <div className="flex items-center justify-between">
                    <div>
                      {/* 제목 */}
                      <div className="flex items-center gap-4 mb-1">
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
                        <div className="flex items-center gap-3">
                          <Link href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-all bg-black/20 hover:bg-black/30 rounded-full p-2.5">
                            <i className="xi-github xi-x text-xl"></i>
                          </Link>
                          {selectedProject.link && (
                            <Link href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-all bg-black/20 hover:bg-black/30 rounded-full p-2.5">
                              <i className="xi-external-link xi-x text-xl"></i>
                            </Link>
                          )}
                        </div>
                      </div>
                      {/* 기간 및 팀 */}
                      <div className="flex items-center gap-2 text-white/90 text-sm mb-1">
                        <span>{selectedProject.period}</span>
                        <span>•</span>
                        <span>{selectedProject.team}</span>
                      </div>
                      {/* 역할 */}
                      <div className="flex items-center gap-2 text-white/80 text-sm">
                        <i className="xi-cog"></i>
                        <span>{selectedProject.role}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 콘텐츠 영역 */}
                <div className="overflow-y-auto flex-1">
                  {/* 정보 섹션 */}
                  <div className="p-4 sm:p-6 md:p-8 space-y-6">
                    {/* 프로젝트 개요 */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                        프로젝트 개요
                      </h3>
                      <div className="bg-card-bg rounded-xl p-4 sm:p-5">
                        <p className="text-sm sm:text-base text-white leading-relaxed">{selectedProject.projectOverview}</p>
                      </div>
                    </div>

                    {/* 프로젝트 설명 */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                        프로젝트 설명
                      </h3>
                      <div className="bg-card-bg rounded-xl p-4 sm:p-5">
                        <p className="text-sm sm:text-base text-white leading-relaxed">{selectedProject.content}</p>
                      </div>
                    </div>

                    {/* 주요 기능 */}
                    {selectedProject.projectFunction && selectedProject.projectFunction.length > 0 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                          <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                          주요 기능
                        </h3>
                        <div className="bg-card-bg rounded-xl p-4 sm:p-5">
                          <ul className="space-y-2">
                            {selectedProject.projectFunction.map((item: string, index: number) => (
                              <li key={index} className="flex items-start gap-2 text-sm sm:text-base text-white">
                                <span className="text-purple-500">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* 프로젝트 목표 */}
                    {selectedProject.projectGoal && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                          <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                          프로젝트 목표
                        </h3>
                        <div className="bg-card-bg rounded-xl p-4 sm:p-5">
                          <p className="flex items-start gap-2 text-sm sm:text-base text-white leading-relaxed">
                            <span className="text-green-500">•</span>
                            <span>{selectedProject.projectGoal}</span>
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 프로젝트 상세 */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                        프로젝트 상세
                      </h3>
                      <div className="space-y-4">
                        {Array.isArray(selectedProject.detailContent) &&
                          selectedProject.detailContent.map((detail, index: number) => (
                            <div key={index} className="bg-card-bg rounded-xl p-4 sm:p-5">
                              <h4 className="text-base sm:text-lg font-bold text-white mb-3">{detail.title}</h4>
                              <ul className="space-y-2">
                                {detail.content.map((item: string, itemIndex: number) => (
                                  <li key={itemIndex} className="flex items-start gap-2 text-sm sm:text-base text-white">
                                    <span className="text-orange-500">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* 트러블슈팅 */}
                    {selectedProject.troubleshooting && selectedProject.troubleshooting.length > 0 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                          <span className="w-1 h-6 bg-red-500 rounded-full"></span>
                          트러블슈팅
                        </h3>
                        <div className="space-y-4">
                          {selectedProject.troubleshooting.map((item, index: number) => (
                            <div key={index} className="bg-card-bg rounded-xl p-4 sm:p-5 space-y-3">
                              <h4 className="text-base sm:text-lg font-bold text-white">{item.title}</h4>
                              {item.problem && (
                                <p className="text-sm sm:text-base text-white">
                                  <span className="px-2 py-1 text-xs font-semibold bg-red-900/30 text-red-400 rounded mb-2">문제</span> {item.problem}
                                </p>
                              )}
                              {item.cause && (
                                <p className="text-sm sm:text-base text-white">
                                  <span className="px-2 py-1 text-xs font-semibold bg-yellow-900/30 text-yellow-400 rounded mb-2">원인</span> {item.cause}
                                </p>
                              )}
                              {item.solution && (
                                <p className="text-sm sm:text-base text-white">
                                  <span className="px-2 py-1 text-xs font-semibold bg-green-900/30 text-green-400 rounded mb-2">해결</span> {item.solution}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 사용 기술 */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-1 h-6 bg-cyan-500 rounded-full"></span>
                        사용 기술
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(selectedProject.skills).map(([category, skillList]) => (
                          <div key={category} className="bg-card-bg rounded-xl p-4 sm:p-5">
                            <h4 className="text-base sm:text-lg font-bold text-white mb-3">{category}</h4>
                            <div className="flex flex-wrap gap-3">
                              {skillList.map((skill: SkillItem) => (
                                <div key={skill.name} className="flex flex-col items-center gap-1.5 group">
                                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-dark-bg p-2 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow relative">
                                    <Image src={skill.img} alt={skill.name} fill className="object-contain rounded-lg" />
                                  </div>
                                  <span className="text-[10px] sm:text-xs text-white text-center">{skill.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 프로젝트 이미지 */}
                    {selectedProject.img && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2">
                          <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                          프로젝트 이미지
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                          {Array.from({ length: Number(selectedProject.img) }, (_, index) => {
                            const orientation = imageOrientations[index] || "landscape";
                            const isPortrait = orientation === "portrait";

                            return (
                              <div
                                key={index}
                                className={`bg-card-bg rounded-xl overflow-hidden shadow-lg cursor-pointer hover:ring-2 hover:ring-pink-500 transition-all ${
                                  isPortrait
                                    ? "col-span-1" // 모바일 스크린샷: 모바일 2장, 데스크톱 5장
                                    : "col-span-2 md:col-span-2" // 데스크톱 스크린샷: 모바일 1장(2칸), 데스크톱 약 3장(2칸씩)
                                }`}
                                onClick={() => openImageModal(`/project-img/${selectedProject.imgUrl}/${index + 1}.webp`)}>
                                <div className={`relative w-full ${isPortrait ? "h-64 md:h-80" : "h-48 md:h-64"}`}>
                                  <Image
                                    src={`/project-img/${selectedProject.imgUrl}/${index + 1}.webp`}
                                    alt={`${selectedProject.title} 이미지 ${index + 1}`}
                                    fill
                                    className="object-cover"
                                    quality={95}
                                    sizes={isPortrait ? "(max-width: 768px) 50vw, 20vw" : "(max-width: 768px) 100vw, 33vw"}
                                    onLoad={(e) => handleImageLoad(index, e)}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* 이미지 확대 모달 */}
      {selectedImage && (
        <div onClick={closeImageModal} className="z-[70] fixed inset-0 flex justify-center items-center bg-black/90 backdrop-blur-sm transition-all">
          <button onClick={closeImageModal} className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200 bg-black/50 hover:bg-black/70 rounded-full p-3 z-[71]">
            <i className="xi-close xi-x text-2xl"></i>
          </button>
          <div className="relative max-w-[95vw] max-h-[95vh] w-auto h-auto" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="확대 이미지" className="max-w-full max-h-[95vh] w-auto h-auto object-contain rounded-lg shadow-2xl" />
          </div>
        </div>
      )}
    </>
  );
};
