import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  Moon,
  Sun,
  ArrowUpRight,
} from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  live?: string;
  source?: string;
  year: string;
}

const projects: Project[] = [
  {
    title: "AI Resume Analyser",
    description:
      "Designed to help users analyze and evaluate resumes using advanced AI and skill-matching. The app provides insights into how well a resume matches a given job description, highlights relevant skills, and offers suggestions for improvement",
    tech: ["React", "Spring Boot", "AI", "Docker", "Cohere AI"],
    live: "https://ai-resume-analyzer-lovat-phi.vercel.app/",
    source: "https://github.com/adhilbayya/AI-Resume-Analyzer.git",
    year: "2025",
  },
  {
    title: "Discuss",
    description:
      "A public discuss application where people can share the ideas they have and other's can comment the idea or counter the idea. The possibilities are limitless",
    tech: ["React", "NextJS", "MongoDB", "AuthJS", "TailwindCSS"],
    live: "https://disscuss.netlify.app",
    source: "https://github.com/adhilbayya/Discuss-app.git",
    year: "2026",
  },
  {
    title: "Bookmark App",
    description:
      "A private bookmark application where you can store the URl's permanently, The user can login using their google account and store securely",
    tech: ["React", "Supabase", "Google OAuth", "TailwindCSS"],
    live: "https://bookmark-app-jade-chi.vercel.app",
    source: "https://github.com/adhilbayya/bookmark-app",
    year: "2026",
  },
  {
    title: "TaskFlow",
    description:
      "Kanban-style task manager with drag-and-drop functionality. Authentication using firebase and database using MongoDB",
    tech: ["Vite", "Firebase", "Tailwind", "MongoDB", "ExpressJS"],
    live: "https://project-management-tool-firebase.vercel.app/",
    source:
      "https://github.com/adhilbayya/project-management-tool-firebase.git",
    year: "2025",
  },
  {
    title: "Chat App",
    description:
      "Simple hobby project just to learn about web sockets and how chats work. Just enter name and room id, Same in the other device. Don't Judge me with these UI",
    tech: ["React", "Socket.io", "Single Page"],
    live: "https://chat-socket-io-0fvj.onrender.com/",
    source: "https://github.com/adhilbayya/chat-socket.io.git",
    year: "2024",
  },

  {
    title: "Snake Game",
    description:
      "Snake game build for the purpose of lerarning javascript mobile movement",
    tech: ["HTML", "Javascript", "CSS"],
    live: "https://paamb.netlify.app/",
    source: "https://github.com/adhilbayya/Snake-Game.git",
    year: "2025",
  },
  {
    title: "Weather App",
    description:
      "Minimal weather forecasting app just build for the sake of learning API.",
    tech: ["React", "Typescript", "OpenWeather API"],
    live: "https://weathersitesimple.netlify.app/",
    source: "https://github.com/adhilbayya/weather-simple.git",
    year: "2024",
  },
  {
    title: "Laundry Lounge",
    description:
      "Minimal website created for local business, Simple one page minimalistic web page.",
    tech: ["React", "WhatsApp API"],
    live: "https://laundrylounge.netlify.app/",
    source: "https://github.com/adhilbayya/laundry-lounge.git",
    year: "2024",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Java",
  "Spring Boot",
  "Node.js",
  "Tailwind CSS",
  "Git",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Vite",
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initial = saved === "dark" || (!saved && prefersDark);
    setIsDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newDark);
  };

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="fixed top-8 right-8 z-50 p-2 border border-black dark:border-white bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
        aria-label="Toggle dark mode"
      >
        {isDark ? (
          <Sun className="w-5 h-5 stroke-black dark:stroke-white" />
        ) : (
          <Moon className="w-5 h-5 stroke-black dark:stroke-white" />
        )}
      </button>

      <section
        id="hero"
        className="min-h-screen flex items-center justify-center bg-[#f5f5f5] dark:bg-black"
      >
        <div className="container mx-auto px-8 max-w-5xl">
          <div className="flex flex-col items-start gap-12">
            <div>
              <div className="text-5xl italic md:text-6xl font-heading  mb-4 text-black dark:text-white leading-tight">
                Hi, I'm
              </div>
              <div className="text-7xl md:text-8xl font-heading  mb-6 text-black dark:text-white leading-tight">
                Adhil Mohmd <span className="text-5xl">VK.</span>
              </div>
              <p className="text-xl italic md:text-2xl font-sans mb-12 text-black dark:text-white font-light tracking-tight">
                <span className="text-sm not-italic">Wanna be</span> Developer
              </p>
            </div>

            <div className="flex gap-6">
              <a
                href="https://github.com/adhilbayya"
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-black dark:border-white p-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
              >
                <Github className="w-5 h-5 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/adhil-mhmd"
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-black dark:border-white p-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
              >
                <Linkedin className="w-5 h-5 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black transition-colors" />
              </a>
              <a
                href="mailto:adhilvk445@gmail.com"
                className="group border border-black dark:border-white p-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
              >
                <Mail className="w-5 h-5 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black transition-colors" />
              </a>
            </div>

            <button
              onClick={() => scrollTo("about")}
              className="group  p-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 mt-8"
            >
              <ChevronDown className="w-6 h-6 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black group-hover:translate-y-1 transition-all" />
            </button>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="py-32 bg-[#f5f5f5] dark:bg-black border-y border-black dark:border-white"
      >
        <div className="container mx-auto px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl font-heading mb-8 text-black dark:text-white">
                About
              </h2>
              <div className="space-y-6 text-lg font-sans text-black dark:text-white font-light leading-relaxed">
                <p>
                  I build fast, accessible web applications with modern
                  JavaScript frameworks and sometimes Java Spring Boot as well.
                  Passionate about clean code, performance, and pixel-perfect
                  design.
                </p>
                <p>
                  When I'm not coding, you'll find me cycling, reading, or
                  playing and watching football.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-5xl font-heading mb-8 text-black dark:text-white">
                Skills
              </h2>
              <div className="flex flex-wrap gap-3">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-4 py-2 border border-black dark:border-white text-black dark:text-white text-sm font-medium font-sans"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-32 bg-[#f5f5f5] dark:bg-black">
        <div className="container mx-auto px-8 max-w-6xl">
          <h2 className="text-5xl font-heading mb-20 text-black dark:text-white">
            Experience
          </h2>
          <div className="space-y-16">
            <div className="group border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <h3 className="text-3xl md:text-4xl font-heading text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors">
                    Java Developer @ Cranes Varsity
                  </h3>
                  <span className="text-sm font-sans text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-medium">
                    Apr 2024 - Jun 2024
                  </span>
                </div>

                <p className="text-lg font-sans mb-8 text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-light leading-relaxed max-w-3xl">
                  This was an intership while I was in college, was a Java full
                  stack dev, it was an unpaid intership where I kick started my
                  career in tech learned a lot about full stack application and
                  how it works. Most importantly learned how to work in a team
                  and contribute.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-16">
            <div className="group border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <h3 className="text-3xl md:text-4xl font-heading text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors">
                    Fullstack Developer @ Tandemloop Technologies
                  </h3>
                  <span className="text-sm font-sans text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-medium">
                    Dec 2025 - Jan 2026
                  </span>
                </div>

                <p className="text-lg font-sans mb-8 text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-light leading-relaxed max-w-3xl">
                  Worked for one month as a full stack dev intern, Where I was
                  working directly under the CTO with his guidance, Was a really
                  good experience, also it was a paid internship, learned a lot
                  and came to know how projects are build in real-life, Team
                  followed Scrum software methodologies and attended every
                  standup's. Was a real good learning experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="py-32 bg-[#f5f5f5] dark:bg-black">
        <div className="container mx-auto px-8 max-w-6xl">
          <h2 className="text-5xl font-heading mb-20 text-black dark:text-white">
            Projects
          </h2>
          <div className="space-y-16">
            {projects.map((p) => (
              <div
                key={p.title}
                className="group border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
              >
                <div className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <h3 className="text-3xl md:text-4xl font-heading text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-sm font-sans text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-medium">
                      {p.year}
                    </span>
                  </div>

                  <p className="text-lg font-sans mb-8 text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-light leading-relaxed max-w-3xl">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-sm px-3 py-1 border border-black dark:border-white text-black dark:text-white group-hover:border-white group-hover:text-white dark:group-hover:border-black dark:group-hover:text-black font-sans font-light"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-6">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-sans hover:underline"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="w-4 h-4 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black transition-colors" />
                      </a>
                    )}
                    {p.source && (
                      <a
                        href={p.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-black dark:text-white group-hover:text-white dark:group-hover:text-black font-sans hover:underline"
                      >
                        <Github className="w-4 h-4 stroke-black dark:stroke-white group-hover:stroke-white dark:group-hover:stroke-black transition-colors" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-32 bg-[#f5f5f5] dark:bg-black border-y border-black dark:border-white"
      >
        <div className="container mx-auto px-8 max-w-3xl text-center">
          <h2 className="text-5xl font-heading italic mb-8 text-black dark:text-white">
            Get In Touch
          </h2>
          <p className="text-lg font-sans mb-12 text-black dark:text-white font-light leading-relaxed">
            I'm always open to discussing new opportunities, freelance projects,
            or just having a good conversation about technology.
          </p>
          <a
            href="mailto:adhilvk445@gmail.com"
            className="inline-flex items-center gap-3 border border-black dark:border-white dark:text-white px-8 py-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black font-medium font-sans transition-all duration-300"
          >
            <span>Email Me</span>
            <ArrowUpRight className="w-5 h-5 stroke-black dark:stroke-white hover:stroke-white dark:hover:stroke-black transition-colors" />
          </a>
        </div>
      </section>

      <footer className="py-8 bg-[#f5f5f5] dark:bg-black text-center">
        <div className="container mx-auto px-8">
          <p className="text-sm font-sans text-black dark:text-white font-light">
            © {new Date().getFullYear()} Adhil Mohammed VK.
          </p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => scrollTo("hero")}
          className="fixed bottom-8 right-8 z-50 border border-black dark:border-white p-4 bg-[#f5f5f5] dark:bg-black hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
        >
          <ArrowUpRight className="w-5 h-5 -rotate-45 stroke-black dark:stroke-white hover:stroke-white dark:hover:stroke-black transition-colors" />
        </button>
      )}
    </>
  );
}
