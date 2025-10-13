import Image from "next/image";
import { Data, SkillItem } from "../type";

export default function SkillSection({ data }: { data: Data }) {
  return (
    <section id="skill" data-aos="fade-up" className="w-full max-w-4xl flex flex-col gap-8 sm:gap-10 md:gap-12 mb-16 sm:mb-20 md:mb-24">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold relative pb-1 sm:pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 sm:after:w-14 md:after:w-16 after:h-1 after:bg-blue-500 after:rounded">Skills</h2>
      {Object.entries(data.skills).map(([category, skillList]) => (
        <div key={category} className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          <h3 className="text-lg sm:text-xl md:text-xl font-bold">{category}</h3>
          <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8">
            {skillList.map((skill: SkillItem) => (
              <div key={skill.name} tabIndex={0} className="group relative flex flex-col items-center gap-2 sm:gap-2.5 md:gap-3 transition-transform duration-200 hover:-translate-y-1 focus:outline-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center rounded-lg p-2 sm:p-2.5 md:p-3">
                  <Image src={skill.img} alt={skill.name} className="w-full h-full object-contain" width={80} height={80} />
                </div>
                {/* visually hidden label for screen readers */}
                <span className="sr-only">{skill.name}</span>

                {/* Tooltip / modal above the icon (hidden by default, shown on hover or focus) */}
                <div className="pointer-events-none absolute bottom-full mb-3 left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus:opacity-100 group-hover:pointer-events-auto group-focus:pointer-events-auto">
                  <div className="rounded-lg px-3 py-2 text-xs shadow-lg bg-[#373737] text-white whitespace-nowrap">{skill.name}</div>
                  {/* 화살표 (rotated square) */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 h-2 w-2 rotate-45 bg-[#373737] pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
