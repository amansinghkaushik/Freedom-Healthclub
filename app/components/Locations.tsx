import { publishedOffices } from "../content/organization";

export function Locations({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`location-grid ${compact ? "location-grid--compact" : ""}`}>
      {publishedOffices.map((location) => (
        <article className="location-card" key={location.id}>
          <p className="eyebrow">{location.type}</p>
          <h3>{location.name}</h3>
          <address>
            {location.lines.map((line) => <span key={line}>{line}</span>)}
          </address>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.query)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${location.name} (opens in a new tab)`}
          >
            Get directions
          </a>
        </article>
      ))}
    </div>
  );
}
