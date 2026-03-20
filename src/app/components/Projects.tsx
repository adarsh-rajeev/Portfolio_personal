import { useRef } from "react";
import { Code } from "lucide-react";
import { Section } from "./Section";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Project Coming Soon",
    description:
      "I am currently working on new web development projects. They will be added here soon. Stay tuned!",
    tech: ["HTML", "CSS", "JavaScript", "React (Learning)"],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=60&w=600",
    accent: "border-[#FF2E2E]/30",
    titleColor: "text-[#FF2E2E]",
  },
  {
    title: "Project Coming Soon",
    description:
      "I am currently working on new web development projects. They will be added here soon. Stay tuned!",
    tech: ["HTML", "CSS", "JavaScript", "React (Learning)"],
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=60&w=600",
    accent: "border-[#FFD400]/30",
    titleColor: "text-[#FFD400]",
  },
  {
    title: "Project Coming Soon",
    description:
      "I am currently working on new web development projects. They will be added here soon. Stay tuned!",
    tech: ["HTML", "CSS", "JavaScript", "React (Learning)"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=60&w=600",
    accent: "border-[#FF2E2E]/30",
    titleColor: "text-[#FF2E2E]",
  },
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".projects-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-header",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".projects-container",
            start: "top 75%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <Section
      id="projects"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-12 overflow-hidden"
    >
      {/* Lightweight background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,46,0.04) 0%, rgba(255,212,0,0.03) 50%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12" ref={containerRef}>
        <div className="projects-header text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.3em] text-[#FF2E2E] uppercase mb-4">
            Recent Work
          </h2>
          <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD400] to-white">
              Projects
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A selection of my best projects, demonstrating my skills in web
            development, interactive design, and backend logic.
          </p>
        </div>

        <div className="projects-container grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <article
              key={index}
              className={`project-card group relative bg-[#1A1A1A]/80 border ${project.accent} rounded-3xl overflow-hidden transition-transform duration-400 hover:-translate-y-3 will-change-transform`}
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-400 z-10" />
                <img
                  src={project.image}
                  alt={`${project.title} - placeholder for upcoming project`}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={224}
                />

                {/* Tag */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider rounded-full border border-white/10 inline-flex items-center gap-1">
                    <Code
                      size={12}
                      className="text-[#FFD400]"
                      aria-hidden="true"
                    />
                    Project
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative z-20 bg-gradient-to-t from-[#0F0F0F] via-[#1A1A1A] to-transparent">
                <h4
                  className={`text-2xl font-black mb-3 ${project.titleColor}`}
                >
                  {project.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold rounded-md group-hover:border-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* WIP Label */}
                <div className="flex items-center justify-center pt-4 border-t border-white/10">
                  <div className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 overflow-hidden">
                    <div
                      className="w-2 h-2 rounded-full bg-[#FFD400] animate-pulse"
                      aria-hidden="true"
                    />
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white uppercase tracking-widest text-sm">
                      Work in Progress
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
