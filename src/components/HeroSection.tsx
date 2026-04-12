import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroSection = () => {
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current!.children, {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full screen 3D Spline background */}
      <div className="absolute inset-0 w-full h-full">
        <iframe
          src="https://my.spline.design/aidatamodelinteraction-KV3P1eDf82dVmFbCcaIvEtDx/"
          frameBorder="0"
          width="100%"
          height="100%"
          title="3D Spline Scene"
          style={{ border: "none" }}
          loading="lazy"
          className="w-full h-full"
        />
      </div>
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background/80 pointer-events-none" />
      
      {/* Orbital ring decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full border border-primary/10 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full border border-primary/5 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div ref={headlineRef} className="max-w-3xl mx-auto text-center">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">
            AI/ML Developer & Full Stack Engineer
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Hi, I'm{" "}
            <span className="gradient-text">Abhinav</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
            Building intelligent systems, scalable apps, and real-world AI solutions.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              href="#contact"
              className="glow-button px-8 py-3 rounded-full font-semibold text-foreground inline-block"
              data-hover
            >
              Hire Me
            </a>
            <a
              href="#projects"
              className="glass glass-hover px-8 py-3 rounded-full font-semibold text-foreground inline-block transition-all"
              data-hover
            >
              View Projects
            </a>
          </div>
        </div>
      </div>

      {/* Glow orb */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full opacity-20 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(210,100%,65%), transparent)" }}
      />
    </section>
  );
};

export default HeroSection;
