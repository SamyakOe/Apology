import TypeWriterText from "./TypeWriterText";
import Petal from "./Petal";
import { useState } from "react";
function App() {
  const petalColors = [
    "rgba(167,139,250,0.5)",
    "rgba(139,168,250,0.5)",
    "rgba(196,167,250,0.5)",
  ];
  const [petals] = useState(() => {
    const petalCount = Math.floor(Math.random() * 10 + 5);
    return Array.from({ length: petalCount }, (_, i) => ({
      id: i,
      location: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 5,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      rotation: Math.random() * 360,
    }));
  });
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
      <TypeWriterText text="Hey..." />
      <TypeWriterText text="I didn't know how to say this..." />
      <TypeWriterText text="So I made this..." />
      <TypeWriterText text="I know I’ve disappointed you..." />
      <TypeWriterText text="And I know it probably happened more than once..." />
      <TypeWriterText text="Even when I never meant to hurt you..." />
      <TypeWriterText text="I think I assumed your feelings without asking..." />
      <TypeWriterText text="I am really sorry." size="large" />
      <TypeWriterText text="You deserved more care from me." />
      <TypeWriterText text="More Consistency." />
      <TypeWriterText text="More Effort." />
      <TypeWriterText
        text="You matter to me more than I’ve been able to show properly."
        size="large"
      />
      <TypeWriterText text="And losing your trust scares me more than I can explain." />
      <TypeWriterText text="I don’t expect this page to fix everything." />
      <TypeWriterText text="I just wanted you to know that I mean every word." />
      <TypeWriterText text="And that I’m willing to do better." size="large" />
      <div className="flex justify-center min-h-screen items-center px-10 flex-col gap-6 text-center">
        <div className="text-5xl animate-icon-pulse">🤍</div>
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

export default App;
