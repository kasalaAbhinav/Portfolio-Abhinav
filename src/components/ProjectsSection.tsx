import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Music Recommendation System",
    subtitle: "Based on Facial Expression",
    description:
      "Real-time music recommendation system that analyzes facial expressions to suggest mood-based tracks. Implements a pre-trained neural network for emotion detection with accurate classification across multiple expressions, integrated with YouTube API for seamless media playback.",
    tech: ["Python", "OpenCV", "TensorFlow/Keras", "NumPy", "YouTube API"],
    github: "https://github.com/kasalaAbhinav/Music-Recommendation-System-Based-on-Facial-Expression",
  },
  {
    title: "Vidya Disha",
    subtitle: "AI-Powered Career Advisor",
    description:
      "AI-driven career advisory platform using Google Generative AI and MERN stack for personalized guidance. Features responsive React interfaces, secure JWT authentication, MongoDB schemas, and an integrated AI chat and mentorship framework for real-time insights.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Generative AI", "JWT"],
    github: "https://github.com/kasalaAbhinav/VIDIYADISHA",
  },
  {
    title: "HealChain",
    subtitle: "Secure Collaborative Healthcare Intelligence",
    description:
      "Privacy-preserving healthcare AI platform using Federated Learning, Blockchain, and Explainable AI for secure multi-hospital collaboration. Features trust-based aggregation with smart contracts and an interactive dashboard for XAI clinical decision support.",
    tech: ["Python", "Federated Learning", "Blockchain", "XAI", "Smart Contracts"],
    github: "#",
  },
];

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(".project-card", { opacity: 0, y: 30 });
      
      // Animate in when scrolled into view
      gsap.to(".project-card", {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: "top 75%",
          toggleActions: "play none none none"
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 bg-background z-20" style={{ position: 'relative' }}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="project-card glass glow-border-hover glow-box-hover rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 group bg-card backdrop-blur-xl border border-border/50"
              style={{ minHeight: "380px", opacity: 1 }}
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-primary/70 font-medium mt-1">{p.subtitle}</p>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                {p.github !== "#" && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-hover>
                    <Github size={16} /> Code
                  </a>
                )}
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors ml-auto" data-hover>
                  <ExternalLink size={16} /> View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
