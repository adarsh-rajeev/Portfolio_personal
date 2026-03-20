import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section } from "./Section";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    tagline: "2023 - Present",
    title: "BCA Program",
    text: "Started my Bachelor of Computer Applications degree and began building a strong foundation in programming, computer networks, and databases.",
    accent: "#FFD400",
  },
  {
    tagline: "2024",
    title: "Web Development Journey",
    text: "Started learning HTML, CSS, and JavaScript and began building responsive web projects to practice UI and frontend development.",
    accent: "#FF2E2E",
  },
  {
    tagline: "2025",
    title: "Portfolio & Projects",
    text: "Built personal projects and a developer portfolio to showcase my work and improve practical development skills.",
    accent: "#FFD400",
  },
  {
    tagline: "Ongoing",
    title: "Skill Growth",
    text: "Continuously improving my frontend development skills while learning new tools and technologies.",
    accent: "#FF2E2E",
  },
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".journey-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".journey-header",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>(".timeline-card");

      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;

        const nextCard = cards[index + 1];
        const innerCard = card.querySelector(".card-inner");

        if (innerCard) {
          gsap.to(innerCard, {
            scale: 0.95 - (cards.length - index) * 0.01,
            opacity: 0.4,
            y: -20,
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 40%",
              end: "top 20%",
              scrub: true,
            },
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <Section
      id="journey"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-32 !overflow-visible"
    >
      {/* Lightweight background */}
      <div
        className="absolute top-0 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,212,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div
        className="max-w-4xl mx-auto px-6 sm:px-12 relative z-10"
        ref={containerRef}
      >
        {/* Header */}
        <div className="journey-header text-center mb-24">
          <h2 className="text-sm font-bold tracking-[0.3em] text-[#FFD400] uppercase mb-4">
            Timeline
          </h2>
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E2E] to-white">
              Journey
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A timeline of my learning journey as a BCA student and aspiring web
            developer, highlighting key milestones, projects, and skills I've
            developed along the way.
          </p>
        </div>

        {/* Stacked Cards */}
        <div className="relative space-y-16 pb-20">
          {milestones.map((item, index) => (
            <div
              key={index}
              className="timeline-card sticky w-full will-change-transform"
              style={{
                zIndex: index + 10,
                top: `calc(8rem + ${index * 1.5}rem)`,
              }}
            >
              <article
                className="card-inner group relative bg-[#121212]/90 backdrop-blur-lg border border-white/10 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl transition-transform duration-400 hover:-translate-y-2 will-change-transform"
              >
                {/* Glow on Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-400 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${item.accent}, transparent 70%)`,
                  }}
                />

                {/* Accent Top Border */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                  <div className="md:w-1/3 flex-shrink-0">
                    <span
                      className="inline-block px-4 py-2 text-sm font-bold text-white uppercase tracking-wider bg-[#0F0F0F] rounded-full border"
                      style={{ borderColor: `${item.accent}40` }}
                    >
                      {item.tagline}
                    </span>
                  </div>

                  <div className="md:w-2/3">
                    <h4 className="text-3xl font-black text-white mb-4">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>

                {/* Corner accent - lighter */}
                <div className="absolute bottom-0 right-0 w-24 h-24 opacity-15 group-hover:opacity-25 transition-opacity duration-400 pointer-events-none">
                  <div
                    className="absolute bottom-[-20px] right-[-20px] w-full h-full rounded-tl-full blur-xl"
                    style={{ backgroundColor: item.accent }}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
