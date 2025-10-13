import { useCallback } from "react";
import { AboutMeItem } from "../type";

export default function AboutSection(data: { aboutMe: AboutMeItem[] }) {
  // 하이라이트 텍스트 컴포넌트
  const HighlightedText = useCallback(({ text, boldWords }: { text: string; boldWords: string[] }) => {
    if (!boldWords.length) return <>{text}</>;

    const pattern = new RegExp(`(${boldWords.join("|")})`, "g");
    const parts = text.split(pattern);

    return (
      <>
        {parts.map((part, index) =>
          boldWords.includes(part) ? (
            <span key={index} className="font-black inline-block py-0.5 px-1 rounded-md bg-dark-bg">
              {part}
            </span>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </>
    );
  }, []);
  return (
    <section id="about" data-aos="fade-up" className="w-full max-w-4xl flex flex-col gap-10 mb-24">
      <h2 className="h-full text-xl sm:text-2xl md:text-3xl font-bold relative pb-1 sm:pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 sm:after:w-14 md:after:w-16 after:h-1 after:bg-blue-500 after:rounded">About Me</h2>
      <div className="flex flex-col gap-6">
        {data.aboutMe.map((about) => (
          <div key={about.title} className="bg-card-bg rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col gap-4">
            <h3 className="text-lg sm:text-xl md:text-xl font-bold text-start">{about.title}</h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">
              {about.content.map((text, i) => (
                <span key={i} className="text-xs sm:text-sm md:text-base leading-relaxed">
                  {about.bold && <HighlightedText text={text} boldWords={about.bold} />}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
