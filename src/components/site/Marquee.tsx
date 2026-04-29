const items = [
  "Restoran",
  "Ketering",
  "Sala za proslave",
  "Do 350 gostiju",
  "Meso iz privatne mesare",
  "Od 1999. godine",
];

export function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="relative bg-dark grain overflow-hidden border-y border-gold/15 py-6">
      <div className="marquee-track whitespace-nowrap">
        {loop.map((t, i) => (
          <span key={i} className="inline-flex items-center mx-8 font-display italic text-cream text-2xl">
            <span className="text-gold mr-8">✦</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}