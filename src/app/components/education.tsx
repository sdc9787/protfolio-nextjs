import { education } from "../type";

interface EducationProps {
  education: education[];
}

export default function EducationSection({ education }: EducationProps) {
  return (
    <section id="education" data-aos="fade-up" className="w-full h-full max-w-4xl flex flex-col gap-6 sm:gap-8 md:gap-10 mb-16 sm:mb-20 md:mb-24">
      <h2 className="h-full text-xl sm:text-2xl md:text-3xl font-bold relative pb-1 sm:pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 sm:after:w-14 md:after:w-16 after:h-1 after:bg-blue-500 after:rounded">Education</h2>
      <div className="space-y-6 sm:space-y-8 md:space-y-10">
        {education.map((edu, index) => (
          <div key={index} className="bg-card-bg rounded-xl p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 sm:mb-4">
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">{edu.title}</h3>
                <p className="text-sm sm:text-base text-gray-300 mt-1">{edu.subtitle}</p>
              </div>
              <span className="text-xs sm:text-sm md:text-base text-blue-400 font-medium whitespace-nowrap">{edu.period}</span>
            </div>
            <ul className="space-y-2">
              {edu.content.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm md:text-base text-gray-300">
                  <span className="text-blue-500">•</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
