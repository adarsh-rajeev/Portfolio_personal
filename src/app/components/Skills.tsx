import { useRef } from "react";
import {
  FileCode2,
  Paintbrush,
  Braces,
  Network,
  ShieldAlert,
} from "lucide-react";
import { Section } from "./Section";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    name: "HTML5",
    level: 90,
    icon: FileCode2,
    color: "#FF2E2E",
  },
  {
    name: "CSS3 / Tailwind",
    level: 85,
    icon: Paintbrush,
    color: "#FFD400",
  },
  {
    name: "JavaScript",
    level: 75,
    icon: Braces,
    color: "#FFD400",
  },
  {
    name: "Basic Networking",
    level: 60,
    icon: Network,
    color: "#FF2E2E",
  },
  {
    name: "Ethical Hacking basics",
    level: 50,
    icon: ShieldAlert,
    color: "#FF2E2E",
  },
];

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".skills-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-header",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".skill-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skills-list",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // Progress bars - use scaleX instead of width for GPU acceleration
      const progressBars =
        gsap.utils.toArray<HTMLElement>(".progress-fill");
      progressBars.forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 85%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      gsap.fromTo(
        ".skills-right-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skills-right-card",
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
      id="skills"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-12 overflow-hidden"
    >
      {/* Lightweight background */}
      <div
        className="absolute top-0 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,212,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12" ref={containerRef}>
        <div className="skills-header text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-[#FFD400] uppercase mb-4">
            Technical Proficiency
          </h2>
          <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E2E] to-white">
              Skills
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I continuously hone my core capabilities in web development and
            systems administration to stay ahead.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Progress Indicators */}
          <div className="skills-list space-y-8" role="list">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="skill-item relative will-change-transform"
                  role="listitem"
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#1A1A1A] rounded-lg border border-white/5">
                        <Icon
                          size={24}
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-white font-medium text-lg">
                        {skill.name}
                      </span>
                    </div>
                    <span
                      className="text-gray-400 font-bold"
                      aria-label={`${skill.level}% proficiency`}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  {/* Progress Bar Track */}
                  <div
                    className="w-full h-3 bg-[#1A1A1A] rounded-full overflow-hidden border border-white/5"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} skill level`}
                  >
                    <div
                      className="progress-fill h-full rounded-full origin-left"
                      style={{
                        backgroundColor: skill.color,
                        width: `${skill.level}%`,
                        willChange: "transform",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="relative flex items-center justify-center min-h-[400px]">
            <div className="skills-right-card absolute inset-0 rounded-3xl bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-white/10 p-8 flex flex-col justify-center overflow-hidden hover:-translate-y-2 transition-transform duration-400 will-change-transform">
              {/* Lightweight radial accents */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,46,46,0.15) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 w-32 h-32 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,212,0,0.15) 0%, transparent 70%)",
                }}
              />

              <h4 className="text-2xl font-black text-white mb-6 relative z-10">
                Core Focus Areas
              </h4>

              <div className="space-y-6 relative z-10">
                <div className="bg-[#0F0F0F]/50 border border-white/5 rounded-xl p-4 transition-all duration-300 hover:border-[#FF2E2E]/40 hover:bg-[#FF2E2E]/5">
                  <h5 className="text-[#FF2E2E] font-bold mb-2">
                    Frontend Engineering
                  </h5>
                  <p className="text-gray-400 text-sm">
                    Crafting responsive and interactive user interfaces using
                    modern web technologies.
                  </p>
                </div>

                <div className="bg-[#0F0F0F]/50 border border-white/5 rounded-xl p-4 transition-all duration-300 hover:border-[#FFD400]/40 hover:bg-[#FFD400]/5">
                  <h5 className="text-[#FFD400] font-bold mb-2">
                    Security Fundamentals
                  </h5>
                  <p className="text-gray-400 text-sm">
                    Understanding vulnerabilities and building secure, robust
                    web applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
