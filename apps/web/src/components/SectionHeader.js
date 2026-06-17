export function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="section-header">
      <div className="min-w-0">
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {description && (
          <p className="content-description section-description">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}