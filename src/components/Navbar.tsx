import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="text-xl font-bold gradient-text">
            Abhinav
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="glow-button px-5 py-2 rounded-full text-sm font-semibold text-foreground"
            >
              Hire Me
            </a>
          </div>
          <button
            className="md:hidden text-foreground"
            onClick={() => setOpen(true)}
            data-hover
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background/90 backdrop-blur-xl">
          <button
            className="absolute top-6 right-6 text-foreground"
            onClick={() => setOpen(false)}
          >
            <X size={28} />
          </button>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-2xl font-semibold text-foreground py-4 hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="glow-button mt-6 px-8 py-3 rounded-full text-lg font-semibold text-foreground"
            onClick={() => setOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
