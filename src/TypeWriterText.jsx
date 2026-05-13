import { useRef, useEffect } from "react";
import TypeWriter from "typewriter-effect/dist/core";

export default function TypeWriterText(props) {
  const ref = useRef(null);
  useEffect(() => {
      const typewriter = new TypeWriter(ref.current, {
        loop: false,
        delay: 'natural',
      });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            typewriter.typeString(props.text).start();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [props.text]);
  return (
    <div className="flex justify-center min-h-screen items-center px-10 flex-col gap-4">
      <span
        ref={ref}
        className=" max-w-fit text-center overflow-hidden text-xl italic text-[#6b5fa5] font-normal"
        style={{ "--chars": props.text.length }}
      >
        {props.text}
      </span>
    </div>
  );
}
