import { useRef } from "react";
import { User, GraduationCap, Target, Lightbulb } from "lucide-react";
import { Section } from "./Section";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: User,
    title: "Who Am I?",
    description:
      "A passionate Computer Applications student deeply curious about technology and its inner workings.",
    color: "#FF2E2E",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Currently pursuing a Degree in Computer Applications, focusing on fundamentals of computer science.",
    color: "#FFD400",
  },
  {
    icon: Target,
    title: "Aspirations",
    description:
      "Aiming to become a proficient full-stack web developer and explore the fascinating realm of ethical hacking.",
    color: "#FF2E2E",
  },
  {
    icon: Lightbulb,
    title: "Mindset",
    description:
      "Continuous learner, problem solver, and enthusiastic about building secure, efficient applications.",
    color: "#FFD400",
  },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-header",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-cards-container",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <Section
      id="about"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-12 overflow-hidden"
    >
      {/* Lightweight background accents */}
      <div
        className="absolute top-1/4 left-[-100px] w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,46,0.04) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-[-100px] w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,212,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12" ref={containerRef}>
        <div className="about-header text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-[#FF2E2E] uppercase mb-4">
            Introduction
          </h2>
          <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD400] to-white">
              Me
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I'm Adarsh R, an aspiring web developer driven by a strong desire to
            create seamless online experiences. Blending my academic knowledge
            with practical experiments, I am on a journey to build things that
            matter.
          </p>
        </div>

        <div className="about-cards-container grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                key={index}
                className="about-card group relative h-[300px] w-full rounded-2xl cursor-pointer overflow-hidden bg-[#151515] border border-white/5 transition-all duration-400 hover:scale-[1.03] hover:border-transparent will-change-transform"
                style={
                  {
                    "--card-accent": card.color,
                  } as React.CSSProperties
                }
              >
                {/* Simple animated border on hover using pseudo-gradient overlay */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none z-0"
                  style={{
                    padding: "2px",
                    background: `linear-gradient(135deg, ${card.color}, transparent 50%, ${card.color === "#FF2E2E" ? "#FFD400" : "#FF2E2E"})`,
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />

                {/* Highlight Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl pointer-events-none z-10" />

                {/* Content */}
                <div className="relative h-full w-full z-20 p-6 flex flex-col justify-center items-center">
                  <div className="flex flex-col items-center transition-transform duration-400 group-hover:-translate-y-8 ease-out">
                    <div
                      className="mb-4 p-4 bg-[#0F0F0F] rounded-xl border border-white/5 transition-all duration-400 group-hover:rotate-[15deg] group-hover:scale-110"
                      style={{
                        boxShadow: `0 0 0 rgba(0,0,0,0)`,
                      }}
                    >
                      <Icon
                        className="w-8 h-8"
                        style={{ color: card.color }}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="text-xl font-bold text-white tracking-wide">
                      {card.title}
                    </h4>
                  </div>

                  <div className="absolute bottom-8 left-6 right-6 text-center opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 delay-75 ease-out pointer-events-none">
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
