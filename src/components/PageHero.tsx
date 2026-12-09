export default function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: React.ReactNode; lead?: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="page-title reveal">{title}</h1>
        {lead && <p className="page-lead reveal">{lead}</p>}
      </div>
    </section>
  );
}
