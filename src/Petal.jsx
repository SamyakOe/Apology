export default function Petal(props) {
  return (
    <div
      className="fixed rounded-tl-full rounded-br-full bg-[#a78bfa80] w-3 h-3 z-0 animate-petalFall"
      style={{
        left: `${props.location}vw`,
        animationDelay: `${props.delay}s`,
        animationDuration: `${props.duration}s`,
        backgroundColor: props.color,
        transform: `rotate(${props.rotation}deg)`,
      }}
    ></div>
  );
}
