type SectionHeadingProps = {id: string; label: string; title: string; accent: string};

export function SectionHeading({id, label, title, accent}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title} <span>{accent}.</span></h2>
    </header>
  );
}
