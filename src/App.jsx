import TypeWriterText from "./TypeWriterText";
import Petal from "./Petal";
import { useState, useEffect } from "react";
import Closing from "./Closing";
function App() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const petalColors = [
    "rgba(167,139,250,0.5)",
    "rgba(139,168,250,0.5)",
    "rgba(196,167,250,0.5)",
  ];
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const spawn = () => {
      setPetals((prev) => [
        ...prev.slice(-15),
        {
          id: Date.now(),
          location: Math.random() * 100,
          duration: Math.random() * 5 + 5,
          color: petalColors[Math.floor(Math.random() * petalColors.length)],
          rotation: Math.random() * 360,
        },
      ]);
    };
    spawn(); // one immediately
    const interval = setInterval(spawn, 1500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="font-lora bg-[#f0eeff] min-h-screen">
      {petals.map((petal) => (
        <Petal
          key={petal.id}
          location={petal.location}
          delay={petal.delay}
          duration={petal.duration}
          color={petal.color}
          rotation={petal.rotation}
        />
      ))}
      <div
        className="fixed top-0 right-0 w-72 h-72 rounded-full pointer-events-none z-1"
        style={{ background: "rgba(167,139,250,0.08)", filter: "blur(70px)" }}
      />
      <div
        className="fixed bottom-0 left-0 w-56 h-56 rounded-full pointer-events-none z-1"
        style={{ background: "rgba(139,168,250,0.07)", filter: "blur(60px)" }}
      />
      <TypeWriterText text="Hey..." />
      <TypeWriterText text="I didn't know how to say this. So I made this..." />
      <TypeWriterText
        text="I know I’ve disappointed you. And I know it probably happened more than once..."
        speed={80}
      />
      <TypeWriterText text="Even when I never meant to hurt you..." />
      <TypeWriterText
        text="I think I assumed your feelings without asking..."
        speed={120}
      />
      <TypeWriterText text="I am really sorry." size="large" speed={160} />
      <TypeWriterText
        text="You deserved more care from me. More Consistency. More Effort."
        speed={80}
      />
      <TypeWriterText
        text="You matter to me more than I’ve been able to show properly."
        size="large"
        speed={140}
      />
      <TypeWriterText text="And losing your trust scares me more than I can explain." />
      <TypeWriterText
        text="I don’t expect this page to fix everything."
        speed={80}
      />
      <TypeWriterText text="I just wanted you to know that I mean every word." />
      <TypeWriterText
        text="And that I’m willing to do better."
        size="large"
        speed={150}
      />
      <Closing />
    </div>
  );
}

export default App;
