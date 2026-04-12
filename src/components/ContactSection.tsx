import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-animate", {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailTo = `mailto:abhinavkasala55@gmail.com?subject=Portfolio Contact from ${form.name}&body=${form.message}%0A%0AFrom: ${form.email}`;
    window.open(mailTo);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 bg-background/95 z-10">
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center contact-animate">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5 contact-animate">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full glass rounded-xl px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-transparent"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full glass rounded-xl px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-transparent"
          />
          <textarea
            placeholder="Your Message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full glass rounded-xl px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-transparent resize-none"
          />
          <button
            type="submit"
            className="w-full glow-button py-4 rounded-xl font-semibold text-foreground text-lg"
            data-hover
          >
            Send Message
          </button>
        </form>

        <div className="flex justify-center gap-6 mt-12 contact-animate">
          <a href="https://github.com/kasalaabhinav" target="_blank" rel="noopener noreferrer" className="glass glass-hover p-3 rounded-xl transition-all glow-border-hover" data-hover>
            <Github size={22} />
          </a>
          <a href="https://www.linkedin.com/in/abhinavkasala/" target="_blank" rel="noopener noreferrer" className="glass glass-hover p-3 rounded-xl transition-all glow-border-hover" data-hover>
            <Linkedin size={22} />
          </a>
          <a href="mailto:abhinavkasala55@gmail.com" className="glass glass-hover p-3 rounded-xl transition-all glow-border-hover" data-hover>
            <Mail size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
