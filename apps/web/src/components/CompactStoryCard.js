import { contentDescription } from "../descriptions";

export function CompactStoryCard({ item }) {
  const description = contentDescription(item);

  return (
    <a
      href={item.externalUrl || "#"}
      target={item.externalUrl ? "_blank" : undefined}
      rel={item.externalUrl ? "noopener noreferrer" : undefined}
      className="compact-story-card group"
    >
      <div className="meta-row">
        <span>{item.category ?? "Running"}</span>
      </div>
      <h3 className="compact-story-title">{item.title}</h3>
      {description && (
        <p className="content-description compact-story-description">
          {description}
        </p>
      )}
    </a>
  );
}