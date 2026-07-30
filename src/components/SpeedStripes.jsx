export default function SpeedStripes() {
  return (
    <div className="speed-stripes" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
