import { useRef } from "react";
import { Mail, Github, Linkedin, Instagram, MapPin, Send } from "lucide-react";
import { Section } from "./Section";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/adarsh-rajeev",
    icon: Github,
    hoverColor: "hover:text-[#FF2E2E] hover:bg-[#FF2E2E]/10 hover:border-[#FF2E2E]/50",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/adarsh-r-615a94318/",
    icon: Linkedin,
    hoverColor: "hover:text-[#FFD400] hover:bg-[#FFD400]/10 hover:border-[#FFD400]/50",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/_adarsheeee_/",
    icon: Instagram,
    hoverColor: "hover:text-[#FF2E2E] hover:bg-[#FF2E2E]/10 hover:border-[#FF2E2E]/50",
  },
];

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".contact-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-header",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".contact-left",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-container",
            start: "top 75%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".contact-right",
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-container",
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
      id="contact"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-12 overflow-hidden"
    >
      {/* Lightweight background */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,46,0.04) 0%, transparent 70%)",
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10"
        ref={containerRef}
      >
        <div className="contact-header text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-[#FF2E2E] uppercase mb-4">
            Get In Touch
          </h2>
          <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD400] to-white">
              Connect
            </span>
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Whether you have a question or just want to say hi, I'll try my best
            to get back to you!
          </p>
        </div>

        <div className="contact-container grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="contact-left space-y-8 will-change-transform">
            <div className="bg-[#1A1A1A]/60 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#FFD400]/30 transition-colors shadow-lg">
              <h4 className="text-2xl font-bold text-white mb-6">
                Contact Information
              </h4>
              <ul className="space-y-6">
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-[#0F0F0F] border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#FFD400] group-hover:border-[#FFD400]/50 transition-all">
                    <Mail size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Email
                    </span>
                    <a
                      href="mailto:adarshadhi1205@gmail.com"
                      className="text-lg text-white font-medium hover:text-[#FFD400] transition-colors"
                    >
                      adarshadhi1205@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-[#0F0F0F] border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#FF2E2E] group-hover:border-[#FF2E2E]/50 transition-all">
                    <MapPin size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Location
                    </span>
                    <span className="text-lg text-white font-medium">
                      India
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-10 pt-8 border-t border-white/10">
                <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Social Profiles
                </span>
                <div className="flex gap-4">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        className={`w-12 h-12 rounded-full bg-[#0F0F0F] border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${link.hoverColor}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit my ${link.name} profile`}
                      >
                        <Icon size={24} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-right will-change-transform">
            <form
              className="bg-[#1A1A1A]/80 backdrop-blur-lg border border-[#FF2E2E]/20 rounded-3xl p-8 transition-shadow duration-400"
              aria-label="Contact form"
              onSubmit={(e) => e.preventDefault()}
            >
              <h4 className="text-2xl font-bold text-white mb-6">
                Send Me a Message
              </h4>

              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF2E2E] focus:ring-1 focus:ring-[#FF2E2E] transition-all"
                    placeholder="Your Email"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all resize-none"
                    placeholder="Write your message..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full group relative inline-flex items-center justify-center gap-3 bg-[#FF2E2E] hover:bg-[#FF2E2E]/90 text-white font-bold py-4 px-8 rounded-xl overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(255,46,46,0.3)]"
                  aria-label="Send message"
                >
                  <span className="relative z-10">Send Message</span>
                  <Send
                    size={18}
                    className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}
