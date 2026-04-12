import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isTouchDeviceRef = useRef(false);

  useEffect(() => {
    // Check if device has touch capability
    isTouchDeviceRef.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDeviceRef.current) return;

    // Use direct DOM manipulation for zero lag
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Don't render custom cursor on touch devices
  if (isTouchDeviceRef.current) return null;

  return (
    <div className="hidden md:block">
      {/* Ultra-lightweight cursor with direct DOM updates - zero lag */}
      <div
        ref={cursorRef}
        className="fixed w-3 h-3 rounded-full pointer-events-none z-[9999]"
        style={{ 
          background: "hsl(210,100%,65%)", 
          boxShadow: "0 0 12px hsla(210,100%,65%,0.8)",
          transform: 'translate(0px, 0px)',
          willChange: 'transform'
        }}
      />
    </div>
  );
};

export default CustomCursor;
