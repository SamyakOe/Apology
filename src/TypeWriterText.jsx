import { useRef, useEffect } from "react";
import TypeWriter from "typewriter-effect/dist/core";

export default function TypeWriterText(props) {
  const sizeClass =
    props.size === "large"
      ? "text-3xl text-[#4c3d8a]"
      : "text-xl text-[#6b5fa5]";
  const ref = useRef(null);
  useEffect(() => {
    const typewriter = new TypeWriter(ref.current, {
      loop: false,
      delay: props.size === "large"? 120: "natural",
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            typewriter
              .typeString(props.text)
              .callFunction(() => {
                const cursor = ref.current?.querySelector(
                  ".Typewriter__cursor",
                );
                if (cursor) cursor.style.display = "none";
              })
              .start();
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
    <div className="flex justify-center min-h-screen items-center px-10">
      <span
        ref={ref}
        className={`${sizeClass} max-w-fit text-center overflow-hidden  italic  font-normal`}
        style={{ "--chars": props.text.length }}
      >
        {props.text}
      </span>
    </div>
  );
}
