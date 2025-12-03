"use client";

import { useEffect, useState } from "react";
import { Data } from "./type";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillSection from "./components/SkillSection";
import ProjectSection from "./components/ProjectSection";
import EducationSection from "./components/EducationSection";
import Navbar from "./components/Navbar";

export default function Home() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    fetch("/data/data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skill", "project", "education"];
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      for (const id of sections) {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          const sectionTop = window.scrollY + rect.top;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="bg-background text-foreground min-h-screen overflow-hidden">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      <HeroSection />
      <AboutSection aboutMe={data.aboutMe} />
      <SkillSection skills={data.skills} />
      <ProjectSection projects={data.projects} />
      <EducationSection education={data.education} />

      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5">
        <p>© 2025. Shin Dae Cheol. All rights reserved.</p>
      </footer>
    </main>
  );
}
