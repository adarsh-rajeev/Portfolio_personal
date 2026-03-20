import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Journey } from "./components/Journey";
import { Contact } from "./components/Contact";
import { CustomCursor } from "./components/CustomCursor";
import { LoadingScreen } from "./components/LoadingScreen";

function useSEO() {
  useEffect(() => {
    document.title = "Adarsh R | Developer";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setMetaProperty = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta(
      "description",
      "Portfolio of Adarsh R, a BCA student and aspiring web developer focused on building modern, responsive websites."
    );
    setMeta(
      "keywords",
      "Adarsh R, web developer, portfolio, BCA student, frontend developer, ethical hacking, React, JavaScript, HTML, CSS"
    );
    setMeta("author", "Adarsh R");
    setMeta("robots", "index, follow");

    setMetaProperty("og:title", "Adarsh R | Web Developer Portfolio");
    setMetaProperty(
      "og:description",
      "Portfolio of Adarsh R, a BCA student and aspiring web developer focused on building modern, responsive websites."
    );
    setMetaProperty("og:type", "website");
    setMetaProperty("og:locale", "en_US");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Adarsh R | Web Developer Portfolio");
    setMeta(
      "twitter:description",
      "Portfolio of Adarsh R, a BCA student and aspiring web developer focused on building modern, responsive websites."
    );

    const existingLD = document.querySelector(
      'script[type="application/ld+json"]'
    );
    if (!existingLD) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Adarsh R",
        url: window.location.origin,
        jobTitle: "Web Developer",
        description:
          "BCA student and aspiring web developer focused on building modern, responsive websites.",
        email: "adarshadhi1205@gmail.com",
        sameAs: [
          "https://github.com/adarsh-rajeev",
          "https://www.linkedin.com/in/adarsh-r-615a94318/",
          "https://www.instagram.com/_adarsheeee_/",
        ],
        knowsAbout: [
          "Web Development",
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Ethical Hacking",
        ],
      });
      document.head.appendChild(script);
    }
  }, []);
}

export default function App() {
  useSEO();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] text-gray-100 font-sans selection:bg-[#FF2E2E]/30 selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Journey />
            <Contact />
          </main>

          <footer
            className="py-8 text-center border-t border-white/5 bg-[#0F0F0F] relative z-10"
            role="contentinfo"
          >
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Adarsh R. All rights reserved.
            </p>
          </footer>
        </>
      )}
    </div>
  );
}
