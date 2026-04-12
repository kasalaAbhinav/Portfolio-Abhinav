import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-animate", {
        opacity: 0,
        y: 40,
        filter: "blur(8px)",
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 bg-background/95 z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 exp-animate">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-primary/20" />

          <div className="space-y-12">
            <div className="exp-animate relative pl-16 md:pl-20">
              {/* Timeline dot */}
              <div className="absolute left-3 md:left-5 top-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center glow-box">
                <Briefcase size={14} className="text-primary" />
              </div>

              <div className="glass glow-border-hover glow-box-hover rounded-2xl p-6 md:p-8 transition-all duration-500 hover:-translate-y-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Research Intern</h3>
                    <p className="text-primary font-medium">MulticoreWare</p>
                  </div>
                  <span className="text-sm text-muted-foreground font-mono">2024</span>
                </div>

                <ul className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                  <li className="exp-animate flex gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">▹</span>
                    Fine-tuned YOLOv5, YOLOv5 TI Lite, YOLOv8 on a 54K+ image dataset for Indian driving conditions, achieving ~70% mAP.
                  </li>
                  <li className="exp-animate flex gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">▹</span>
                    Applied transfer learning, augmentation (mosaic, HSV shift, rotation), learning rate scheduling, and early stopping to boost accuracy.
                  </li>
                  <li className="exp-animate flex gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">▹</span>
                    Monitored training with Weights & Biases and TensorBoard, refining precision, recall, F1 score, and loss metrics.
                  </li>
                  <li className="exp-animate flex gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">▹</span>
                    Optimized models for Texas Instruments TDA4VM edge SoCs using quantization and compression for real-time inference.
                  </li>
                  <li className="exp-animate flex gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">▹</span>
                    Built deployment pipelines (ONNX, TI Deep Learning Library) and contributed to YOLOv8 TI Lite for ADAS applications.
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-5">
                  {["YOLOv5", "YOLOv8", "Edge AI", "ONNX", "Computer Vision", "W&B"].map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
