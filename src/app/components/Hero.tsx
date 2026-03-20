import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  Terminal,
  Code2,
  Cpu,
} from "lucide-react";
import { Section } from "./Section";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const roles = ["Web Developer", "Ethical Hacking Learner", "Trader"];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const currentRole = roles[currentRoleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCurrentText(
          currentRole.substring(0, currentText.length + (isDeleting ? -1 : 1))
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleScroll = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (element) {
      window.scrollTo({
        top: (element as HTMLElement).offsetTop - 80,
        behavior: "smooth",
      });
    }
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.fromTo(
        ".hero-text-content",
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          ".hero-buttons",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-graphic",
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.3)" },
          "-=0.5"
        );
    },
    { scope: containerRef }
  );

  return (
    <Section
      id="home"
      className="pt-32 relative !justify-center flex items-center min-h-screen"
    >
      {/* Lightweight background gradients */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,46,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(255,212,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div
        className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 w-full"
        ref={containerRef}
      >
        {/* Left Content */}
        <div className="flex flex-col space-y-8">
          <div className="hero-text-content flex flex-col space-y-4 will-change-transform">
            <div className="inline-flex items-center space-x-2 bg-[#FF2E2E]/10 border border-[#FF2E2E]/30 rounded-full px-4 py-2 w-max text-[#FF2E2E] text-sm font-semibold tracking-wide uppercase">
              <Terminal size={16} aria-hidden="true" />
              <span>Hello World, I am</span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tighter">
              Adarsh{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#FF2E2E] to-[#FFD400]">
                R.
              </span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-light text-gray-400 mt-2 min-h-[40px]">
              <span className="font-semibold text-white">BCA Student</span>{" "}
              <span className="text-[#FF2E2E] mx-2" aria-hidden="true">
                |
              </span>{" "}
              <span
                className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white"
                aria-live="polite"
                aria-label={`Current role: ${roles[currentRoleIndex]}`}
              >
                {currentText}
              </span>
              <span
                className="inline-block w-[2px] h-[24px] sm:h-[30px] bg-[#FFD400] ml-1 align-middle animate-[blink_1s_step-end_infinite]"
                aria-hidden="true"
              />
            </h2>

            <p className="text-gray-400 text-lg max-w-xl leading-relaxed mt-4 border-l-2 border-[#FFD400] pl-6 py-1 bg-gradient-to-r from-[#FFD400]/5 to-transparent">
              Passionate about creating modern, interactive web applications and
              diving deep into the world of creative coding and ethical hacking.
            </p>
          </div>

          <div className="hero-buttons flex flex-col sm:flex-row gap-4 pt-4 will-change-transform">
            <button
              onClick={() => handleScroll("#projects")}
              className="group relative inline-flex items-center justify-center gap-3 bg-[#FF2E2E] hover:bg-[#FF2E2E]/90 text-white font-bold py-4 px-8 rounded-full overflow-hidden transition-all hover:shadow-[0_0_25px_rgba(255,46,46,0.4)] hover:-translate-y-1"
              aria-label="View my projects"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowDownRight
                size={20}
                className="relative z-10 group-hover:rotate-[-45deg] transition-transform duration-300"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            </button>

            <button
              onClick={() => handleScroll("#contact")}
              className="group inline-flex items-center justify-center gap-3 bg-transparent border-2 border-[#FFD400]/50 hover:border-[#FFD400] text-white font-bold py-4 px-8 rounded-full transition-all hover:bg-[#FFD400]/10 hover:-translate-y-1"
              aria-label="Go to contact section"
            >
              <span>Contact Me</span>
              <div
                className="w-2 h-2 rounded-full bg-[#FFD400] group-hover:animate-ping"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right Content - Abstract Tech Graphics */}
        <div
          className="hero-graphic relative h-[400px] lg:h-[600px] w-full flex items-center justify-center pointer-events-none will-change-transform"
          aria-hidden="true"
        >
          {/* Central Core - lighter blur */}
          <div className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-[#FF2E2E] to-[#FFD400] blur-2xl opacity-15 animate-pulse" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border border-[#FF2E2E]/20 border-dashed"
            style={{ willChange: "transform" }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] rounded-full border border-[#FFD400]/30"
            style={{ willChange: "transform" }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#FFD400] rounded-full shadow-[0_0_10px_rgba(255,212,0,0.6)]" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 w-32 h-32 sm:w-48 sm:h-48 bg-[#0F0F0F]/80 backdrop-blur-lg border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden"
            style={{ willChange: "transform" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF2E2E]/10 to-[#FFD400]/10" />
            <Code2 size={64} className="text-white opacity-80" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FF2E2E] m-2" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FFD400] m-2" />
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-1/4 right-10 sm:right-20 w-16 h-16 bg-[#0F0F0F]/60 backdrop-blur-md border border-[#FF2E2E]/30 rounded-xl flex items-center justify-center"
            style={{ willChange: "transform" }}
          >
            <Cpu size={24} className="text-[#FF2E2E]" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute bottom-1/4 left-10 sm:left-20 w-20 h-20 bg-[#0F0F0F]/60 backdrop-blur-md border border-[#FFD400]/30 rounded-full flex items-center justify-center"
            style={{ willChange: "transform" }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF2E2E] to-[#FFD400] opacity-80" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group bg-transparent border-none"
        onClick={() => handleScroll("#about")}
        aria-label="Scroll down to About section"
        style={{ willChange: "transform, opacity" }}
      >
        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-2 group-hover:text-[#FF2E2E] transition-colors">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#FF2E2E] to-transparent relative">
          <motion.div
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-0 left-[-2px] w-[5px] h-[5px] rounded-full bg-[#FFD400] shadow-[0_0_6px_rgba(255,212,0,0.8)]"
          />
        </div>
      </motion.button>
    </Section>
  );
}
