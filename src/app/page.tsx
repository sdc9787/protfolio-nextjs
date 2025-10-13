"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Data, Project, SectionMenu, SkillItem } from "./type";
import AOS from "aos";
import Link from "next/link";
import { Modal } from "./components/Modal";
import ProjectSection from "./components/project";
import SkillSection from "./components/skill";
import AboutSection from "./components/about";
import EducationSection from "./components/education";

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
  const sectionMenu: SectionMenu[] = ["home", "about", "skill", "project", "education"];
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
          <Link href="https://github.com/sdc9787" target="_blank" rel="noopener noreferrer" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 shadow-lg flex items-center justify-center rounded-full transition-all hover:opacity-80 bg-white">
            <i className="xi-github xi-x text-dark-bg text-sm sm:text-base md:text-lg"></i>
          </Link>
          <div className="fixed flex items-center justify-center overflow-hidden rounded px-2 py-1 translate-x-[-110%] invisible z-[10] after:absolute after:flex after:left-0 after:top-0 after:right-0 after:bottom-0 after:w-full after:h-full after:bg-[#232323] after:opacity-80 after:z-[-1] group-hover/tooltip:visible">
            <span className="text-[10px] sm:text-xs text-white">github.com/sdc9787</span>
          </div>
        </div>
      </div>

      {/* about me */}
      <AboutSection aboutMe={data.aboutMe} />

      {/* skill & tools */}
      <SkillSection data={data} />

      {/* projects */}
      <ProjectSection projects={data.projects} onProjectClick={openProjectModal} />

      {/* education */}
      <EducationSection education={data.education} />

      {/* Project Detail Modal */}
      <Modal isOpen={!!selectedProject} onClose={closeProjectModal} selectedProject={selectedProject!} />

      {/* Footer */}
      <footer className="w-full max-w-4xl text-center text-gray-400 text-xs sm:text-sm py-6 sm:py-7 md:py-8">
        <p>© 2025. Shin Dae Cheol. All rights reserved.</p>
      </footer>
    </div>
  );
}
