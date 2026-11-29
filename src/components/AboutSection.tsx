import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-animate", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 bg-background/95 z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 about-animate">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile image */}
          <div className="about-animate flex justify-center">
            <div className="relative group">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glow-border glow-box transition-all duration-500 group-hover:scale-105">
                <img
                  src={`${import.meta.env.BASE_URL}images/about-me.png`}
                  alt="Profile picture"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: "0 0 60px hsla(210,100%,65%,0.3)" }}
              />
            </div>
          </div>

          <div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 about-animate">
              I'm Abhinav, a Computer Science graduate passionate about building intelligent applications and AI-powered software products.

My experience spans AI/ML research, LLM application development, and full-stack engineering. During my research internship at MulticoreWare, I worked on computer vision models, deep learning optimization, and edge AI deployment.

I've also worked on AI-powered applications involving Google Generative AI, LLM agents, tool calling, Retrieval-Augmented Generation (RAG), and LLM evaluation.

I enjoy solving engineering problems, experimenting with emerging AI technologies, and building practical solutions that combine intelligent systems with reliable software engineering.

Currently focused on LLM engineering, AI agents, Python backend development, and scalable AI applications.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="about-animate glass glass-hover glow-border-hover rounded-lg px-4 py-3 text-center text-sm font-medium text-foreground transition-all duration-300"
                  data-hover
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
