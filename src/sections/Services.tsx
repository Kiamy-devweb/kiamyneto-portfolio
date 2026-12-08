import {
  Globe, ShoppingCart, LayoutDashboard, Layers,
  MessageSquare, PenTool, Code2, Rocket, ArrowUpRight,
} from "lucide-react";

const EMAIL = "kiamy.webdev@gmail.com";
const mail = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const services = [
  { icon: Globe, title: "Websites & Landing Pages",
    text: "Fast, responsive and beautiful sites that turn visitors into customers.",
    tags: ["React", "CSS", "SEO"] },
  { icon: ShoppingCart, title: "E-commerce Stores",
    text: "Complete online stores with cart, checkout, orders and admin panel — like NetoStore.",
    tags: ["PHP", "MySQL", "JavaScript"] },
  { icon: Layers, title: "Full-Stack Web Apps",
    text: "From idea to a working product: authentication, database, real-time features.",
    tags: ["Node.js", "React", "Socket.IO"] },
  { icon: LayoutDashboard, title: "Dashboards & Admin Panels",
    text: "Clean internal tools to manage your data, orders and users with ease.",
    tags: ["TypeScript", "REST API", "MySQL"] },
];

const steps = [
  { icon: MessageSquare, title: "Brief", text: "We talk about your goals." },
  { icon: PenTool, title: "Design", text: "I shape the look and flow." },
  { icon: Code2, title: "Build", text: "Clean, modern, tested code." },
  { icon: Rocket, title: "Launch", text: "Your project goes live." },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="skills-heading">
          <span className="section-label">03 / SERVICES</span>
          <h2>
            What I can build
            <br />
            <span>for you.</span>
          </h2>
          <p>
            Have an idea or a business that needs to be online? I design and
            develop complete digital solutions, from the first sketch to launch.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <a
                className="service-card"
                key={s.title}
                href={mail(`Project inquiry: ${s.title}`)}
              >
                <div className="service-icon"><Icon size={26} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="project-technologies">
                  {s.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                <span className="service-cta">
                  Request this <ArrowUpRight size={16} />
                </span>
              </a>
            );
          })}
        </div>

        <div className="process">
          <span className="section-label">HOW I WORK</span>
          <div className="process-steps">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div className="process-step" key={s.title}>
                  <span className="process-num">0{i + 1}</span>
                  <Icon size={22} />
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
