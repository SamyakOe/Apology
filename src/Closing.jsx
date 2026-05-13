import { useEffect, useRef, useState } from "react";

export default function Closing() {
  // closing section in App.jsx
  const closingRef = useRef(null);
  const [closingVisible, setClosingVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setClosingVisible(true);
        else setClosingVisible(false);
      },
      { threshold: 0.3 },
    );
    if (closingRef.current) observer.observe(closingRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className=" flex justify-center min-h-screen items-center px-10 flex-col gap-6 text-center ">
      <div
        ref={closingRef}
        className="transition-all duration-1000"
        style={{
          opacity: closingVisible ? 1 : 0,
          transform: closingVisible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <div className="text-5xl animate-icon-pulse mb-6">🤍</div>
        <p className="text-2xl italic text-[#4c3d8a] font-lora max-w-xs leading-relaxed">
          "Take all the time you need. I'll be here."
        </p>
        <p
          className="text-sm tracking-widest uppercase text-[#a78bfa]"
          style={{ fontFamily: "sans-serif", letterSpacing: "3px" }}
        >
          — always, Samyak
        </p>
      </div>
    </div>
  );
}
