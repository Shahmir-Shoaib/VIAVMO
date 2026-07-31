export default function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-cyan-300/40"
          style={{
            width: `${4 + (index % 4)}px`,
            height: `${4 + (index % 4)}px`,
            top: `${(index * 12) % 100}%`,
            left: `${(index * 19) % 100}%`,
            animation: `float ${6 + (index % 5)}s ease-in-out infinite`,
            animationDelay: `${index * 0.25}s`,
          }}
        />
      ))}
    </div>
  );
}
