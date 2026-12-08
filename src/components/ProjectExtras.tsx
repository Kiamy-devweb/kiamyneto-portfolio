import { ArrowUpRight, Mail } from "lucide-react";

export type GlanceItem = { label: string; value: string };

export function ProjectGlance({ items }: { items: GlanceItem[] }) {
  return (
    <section className="project-glance" aria-label="Project at a glance">
      {items.map((i) => (
        <div key={i.label}>
          <span>{i.label}</span>
          <strong>{i.value}</strong>
        </div>
      ))}
    </section>
  );
}

export function ProjectCTA({ name, kind }: { name: string; kind: string }) {
  const subject = encodeURIComponent(`I liked ${name} — let's talk about my project`);
  return (
    <section className="project-cta">
      <span className="section-label">LIKED WHAT YOU SAW?</span>
      <h2>
        Need {kind}
        <br />
        <span>like this one?</span>
      </h2>
      <p>
        Tell me about your idea and I'll help you turn it into a real,
        working product — from design to launch.
      </p>
      <div className="project-cta-actions">
        <a href={`mailto:kiamy.webdev@gmail.com?subject=${subject}`} className="btn-primary">
          <Mail size={18} /> Start a project <ArrowUpRight size={18} />
        </a>
        <a href="/#projects" className="btn-secondary">See more work</a>
      </div>
    </section>
  );
}