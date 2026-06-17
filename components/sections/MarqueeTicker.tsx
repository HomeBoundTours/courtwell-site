const ITEMS = [
  "200+ Backyards Transformed",
  "Sports Courts & Pickleball",
  "Custom Concrete Patios",
  "Pergolas & Shade Structures",
  "Outdoor Kitchens & BBQ Islands",
  "Artificial Turf & Putting Greens",
  "Pool Deck Resurfacing",
  "Licensed & Insured in Arizona",
  "Free Site Assessment",
  "Phoenix Metro Specialists",
  "HOA Projects Welcome",
  "Builder-Backed Warranty",
];

export default function MarqueeTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="pb-marquee-wrap" aria-hidden="true">
      <div className="pb-marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="pb-marquee-item">
            {item}
            <span className="pb-marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
