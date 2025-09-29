"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Data, Project, SectionMenu, SkillItem } from "./type";
import AOS from "aos";
import { Modal } from "./components/Modal";
import About from "./components/about";
import Skill from "./components/skill";

export default function Home() {
  // 포토폴리오 데이터
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    fetch("/data/data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((error) => console.error(error));
  }, []);

  // 타이핑 애니메이션
  const TITLE_TEXT = "프론트엔드 개발자 신대철입니다.";
  const TYPING_SPEED = 150; // ms

  const [typedText, setTypedText] = useState("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let currentIndex = 0;

    const typeCharacter = () => {
      if (currentIndex < TITLE_TEXT.length) {
        setTypedText(TITLE_TEXT.slice(0, currentIndex + 1));
        currentIndex++;
        typingTimeoutRef.current = setTimeout(typeCharacter, TYPING_SPEED);
      }
    };

    // 초기화 및 시작
    setTypedText("");
    typeCharacter();

    // 클린업
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []); // 빈 의존성 배열로 마운트 시 한 번만 실행

  // 섹션 메뉴
  const sectionMenu: SectionMenu[] = ["home", "about", "skill", "project", "education", "contact"];
  const [activeSection, setActiveSection] = useState<SectionMenu>("home");

  // 선택된 프로젝트
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openProjectModal = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // 스크롤 감지
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      for (const id of sectionMenu) {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          const sectionTop = window.scrollY + rect.top;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(id);
            break; // 첫 번째 매칭되는 섹션을 찾으면 중단
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // 초기 실행
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionMenu]);

  // AOS 초기화
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // 섹션 스크롤 핸들러
  const scrollToSection = useCallback((sectionId: SectionMenu) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  if (!data) {
    return <div className="min-h-screen bg-dark-bg flex items-center justify-center"></div>;
  }

  return (
    <div className="relative font-medium bg-dark-bg text-gray-100 flex flex-col items-center justify-start px-4 md:px-8 lg:px-20 gap-12 md:gap-16 lg:gap-20">
      {/*첫 메인 화면*/}
      <section id="home" className="h-[80dvh] w-full flex flex-col items-center justify-center">
        <div className="animate-typing overflow-hidden whitespace-nowrap border-r-4 border-r-white pr-1 text-xl sm:text-2xl md:text-4xl lg:text-5xl text-white font-bold">{typedText}</div>
      </section>

      {/*nav바 */}
      <nav className="sticky top-6 sm:top-8 md:top-10 z-50 flex justify-center items-center gap-1 sm:gap-2 bg-nav-bg px-1 sm:px-2 md:px-3 py-1.5 sm:py-2 rounded-full backdrop-blur-md shadow-lg mb-10 sm:mb-12 md:mb-16">
        {sectionMenu.map((item) => (
          <button
            key={item}
            className={`cursor-pointer font-bold transition-all rounded-full px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-[0.6rem] sm:text-xs md:text-sm lg:text-base ${activeSection === item ? "bg-dark-bg text-blue-400" : "hover:bg-gray-700/50 text-gray-200"}`}
            onClick={() => scrollToSection(item)}>
            {item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
      </nav>

      {/* 오른쪽 하단 이메일, github 버튼 fixed */}
      <div className="fixed bottom-3 sm:bottom-4 md:bottom-5 right-3 sm:right-4 md:right-5 z-50 flex flex-col gap-2 items-center justify-center transition-all">
        {/* 이메일 주소 복사 */}
        <div className="relative flex items-center group/tooltip">
          <button name="이메일 주소 복사" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 shadow-lg flex items-center justify-center rounded-full transition-all hover:opacity-80 bg-white cursor-pointer" onClick={() => navigator.clipboard.writeText("sfc9787@gmail.com")}>
            <i className="xi-mail xi-x text-dark-bg text-sm sm:text-base md:text-lg"></i>
          </button>
          <div className="fixed flex items-center justify-center overflow-hidden rounded px-2 py-1 translate-x-[-110%] invisible z-[10] after:absolute after:flex after:left-0 after:top-0 after:right-0 after:bottom-0 after:w-full after:h-full after:bg-[#232323] after:opacity-80 after:z-[-1] group-hover/tooltip:visible">
            <span className="text-[10px] sm:text-xs text-white">sfc9787@gmail.com</span>
          </div>
        </div>

        {/* 깃허브 링크 이동*/}
        <div className="relative flex items-center group/tooltip">
          <a href="https://github.com/sdc9787" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 shadow-lg flex items-center justify-center rounded-full transition-all hover:opacity-80 bg-white">
            <i className="xi-github xi-x text-dark-bg text-sm sm:text-base md:text-lg"></i>
          </a>
          <div className="fixed flex items-center justify-center overflow-hidden rounded px-2 py-1 translate-x-[-110%] invisible z-[10] after:absolute after:flex after:left-0 after:top-0 after:right-0 after:bottom-0 after:w-full after:h-full after:bg-[#232323] after:opacity-80 after:z-[-1] group-hover/tooltip:visible">
            <span className="text-[10px] sm:text-xs text-white">github.com/sdc9787</span>
          </div>
        </div>
      </div>

      {/* about me */}
      <About aboutMe={data.aboutMe} />

      {/* skill & tools */}
      <Skill data={data} />

      {/* projects */}
      <section id="project" data-aos="fade-up" className="w-full h-full max-w-4xl flex flex-col gap-6 sm:gap-8 md:gap-10 mb-16 sm:mb-20 md:mb-24">
        <h2 className="h-full text-xl sm:text-2xl md:text-3xl font-bold relative pb-1 sm:pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 sm:after:w-14 md:after:w-16 after:h-1 after:bg-blue-500 after:rounded">Projects</h2>
        {data.projects.map((project) => (
          <div key={project.title} className="h-full bg-card-bg rounded-xl p-3 sm:p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            <div className="col-span-2 flex flex-col gap-1 sm:gap-1.5 md:gap-2">
              <div className="flex gap-2 justify-start items-center">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mr-2 sm:mr-2.5 md:mr-3">{project.title}</h3>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <i className="xi-github xi-x cursor-pointer transition-all hover:text-blue-400 text-sm sm:text-base md:text-lg"></i>
                </a>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <i className="xi-external-link xi-x cursor-pointer transition-all hover:text-blue-400 text-sm sm:text-base md:text-lg"></i>
                  </a>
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
              <button onClick={() => openProjectModal(project)} className="cursor-pointer bg-blue-400 hover:bg-blue-500 transition-all w-full h-full py-1.5 sm:py-2 md:py-2.5 rounded-lg text-white font-semibold text-sm sm:text-base md:text-lg">
                상세보기
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Project Detail Modal */}
      <Modal isOpen={!!selectedProject} onClose={closeProjectModal} selectedProject={selectedProject!} />

      {/* Footer */}
      <footer className="w-full max-w-4xl text-center text-gray-400 text-xs sm:text-sm py-6 sm:py-7 md:py-8">
        <p>© 2025. Shin Dae Cheol. All rights reserved.</p>
      </footer>
    </div>
  );
}
