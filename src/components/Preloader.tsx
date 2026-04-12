import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Faster, simpler preloader - reduced from 2s to 0.8s
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500"
      style={{ opacity: progress < 100 ? 1 : 0, pointerEvents: progress < 100 ? 'auto' : 'none' as const }}
    >
      <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-8">
        Abhinav
      </h1>
      <div className="w-64">
        <div className="h-[2px] w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-100"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, hsl(210,100%,56%), hsl(200,100%,74%))",
              boxShadow: "0 0 10px hsla(210,100%,65%,0.5)",
            }}
          />
        </div>
        <p className="text-center text-sm text-muted-foreground mt-3 font-mono">
          {progress}%
        </p>
      </div>
    </div>
  );
};

export default Preloader;
