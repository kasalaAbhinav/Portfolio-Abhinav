import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    category: "Generative AI & LLM Engineering",
    skills: ["LLM Integration", "LLM Agents", "Tool Calling", "Function Calling", "RAG", "Prompt Engineering", "LLM Evaluation", "Google Generative AI"],
  },
  {
    category: "Backend Development",
    skills: ["Python Backend Development", "Node.js", "Express.js", "Spring Boot", "Spring Data JPA", "REST APIs", "Maven"],
  },
  {
    category: "AI/ML & Data Science",
    skills: ["Machine Learning", "Deep Learning", "YOLOv5", "YOLOv8", "OpenCV", "Transfer Learning", "Model Evaluation", "Model Optimization"],
  },
  {
    category: "Retrieval & Search Technologies",
    skills: ["Embeddings", "Vector Databases", "Semantic Search"],
  },
  {
    category: "Frontend Development",
    skills: ["React.js", "HTML5/CSS3", "Tailwind CSS"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Docker", "Git/GitHub", "Postman", "ONNX", "TensorBoard", "Weights & Biases"],
  },
];

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-category", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 bg-background/95 z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center skill-category">
          Technical <span className="gradient-text">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="skill-category glass glow-border-hover rounded-2xl p-6 bg-card/50 backdrop-blur-xl"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
