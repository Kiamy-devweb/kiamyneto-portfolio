import { ProjectGlance, ProjectCTA } from "../components/ProjectExtras";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  ShieldCheck,
  Images,
  Gamepad2,
  Database,
  Cloud,
  Smartphone,
  BookOpen,
  CalendarHeart,
  Gift,
  Mail,
  Music2,
  Target,
  Sparkles,
  MapPin,
  BatteryCharging,
  Smile,
  Play,
  LockKeyhole,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Real-Time Messaging",
    description:
      "Instant private conversations with image sharing and interactive messaging features.",
  },
  {
    icon: Images,
    title: "Shared Memories",
    description:
      "A personal space to preserve photos, meaningful experiences, and unforgettable moments.",
  },
  {
    icon: BookOpen,
    title: "Our Story & Diary",
    description:
      "A relationship timeline and shared diary for preserving thoughts, feelings, and memories.",
  },
  {
    icon: CalendarHeart,
    title: "Important Dates",
    description:
      "Keep meaningful occasions, anniversaries, and special milestones organized.",
  },
  {
    icon: Gift,
    title: "Special Surprises",
    description:
      "Create thoughtful surprises and personalized messages for someone special.",
  },
  {
    icon: Mail,
    title: "Virtual Letters",
    description:
      "Write and exchange heartfelt letters in a private digital environment.",
  },
  {
    icon: Music2,
    title: "Shared Music",
    description:
      "Share meaningful songs, personal dedications, and musical memories.",
  },
  {
    icon: Gamepad2,
    title: "Couple Games",
    description:
      "Enjoy interactive games and activities designed for two people.",
  },
  {
    icon: Smile,
    title: "Daily Mood",
    description:
      "Express daily emotions and share how you are feeling.",
  },
  {
    icon: Target,
    title: "Goals & Dreams",
    description:
      "Organize shared ambitions, future plans, and meaningful goals.",
  },
  {
    icon: MapPin,
    title: "Location Sharing",
    description:
      "Share location information when enabled and permitted by the user.",
  },
  {
    icon: BatteryCharging,
    title: "Battery Information",
    description:
      "View available device battery information when supported by the browser.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Vite",
  "Node.js",
  "Express",
  "MySQL",
  "Socket.IO",
  "Cloudinary",
  "JWT",
];

export default function NOS() {
  return (
    <main className="nos-project-page">
      <div className="nos-project-container">
        <a href="/#projects" className="nos-back">
          <ArrowLeft size={18} />
          Back to Portfolio
        </a>

        <header className="nos-hero">
          <div className="nos-hero-glow" />

          <span className="nos-eyebrow">
            <Sparkles size={15} />
            FULL STACK DEVELOPMENT · PRIVATE WEB APP
          </span>

          <div className="nos-hero-icon">
            <Heart size={34} fill="currentColor" />
          </div>

          <h1>
            NÓS <span>❤️</span>
          </h1>

          <p className="nos-subtitle">
            One Space. Two Hearts. Endless Memories.
          </p>

          <p className="nos-intro">
            A private digital experience designed to
            connect two people through meaningful
            conversations, shared memories, interactive
            experiences, and everyday moments.
          </p>

          <div className="nos-hero-actions">
            <a href="#nos-features" className="nos-primary-button">
              <Heart size={17} />
              Explore Features
            </a>

            <a href="#nos-showcase" className="nos-secondary-button">
              <Play size={17} />
              Watch Presentation
            </a>
          </div>

          <div className="nos-hero-tags">
            <span>React</span>
            <span>Node.js</span>
            <span>MySQL</span>
            <span>Socket.IO</span>
          </div>
        </header>
        <ProjectGlance
          items={[
            { label: "TYPE", value: "Private web app" },
            { label: "ROLE", value: "Full-Stack Developer" },
            { label: "REAL-TIME", value: "Socket.IO" },
            { label: "STACK", value: "React · Node · MySQL" },
            { label: "FEATURES", value: `${features.length} built` },
          ]}
        />
        <section className="nos-section nos-overview">
          <div className="nos-section-heading">
            <span className="nos-section-label">01 / INTRODUCTION</span>
            <h2>About the Project</h2>
          </div>

          <p>
            NÓS is a full-stack web application created
            as a private digital space for two people.
            It combines communication, shared experiences,
            personal organization, and interactive
            activities in a responsive interface.
          </p>

          <p>
            The project demonstrates the integration of
            modern frontend development, backend APIs,
            relational databases, real-time communication,
            and cloud-based media storage.
          </p>

          <div className="nos-highlights">
            <div>
              <MessageCircle size={23} />
              <h3>Real-Time</h3>
              <p>Interactive communication</p>
            </div>

            <div>
              <LockKeyhole size={23} />
              <h3>Private Access</h3>
              <p>Authenticated users</p>
            </div>

            <div>
              <Smartphone size={23} />
              <h3>Responsive</h3>
              <p>Mobile-friendly experience</p>
            </div>
          </div>
        </section>

        <section
          className="nos-section"
          id="nos-features"
        >
          <div className="nos-section-heading">
            <span className="nos-section-label">
              02 / APPLICATION FEATURES
            </span>
            <h2>Built for Meaningful Connections</h2>
            <p>
              Explore the features that bring communication,
              memories, and shared experiences together.
            </p>
          </div>

          <div className="nos-feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="nos-feature" key={title}>
                <div className="nos-feature-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="nos-section">
          <div className="nos-section-heading">
            <span className="nos-section-label">
              03 / TECHNOLOGY STACK
            </span>
            <h2>Technologies Used</h2>
            <p>
              A modern full-stack architecture combining
              frontend, backend, database, and cloud services.
            </p>
          </div>

          <div className="nos-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="nos-section">
          <div className="nos-section-heading">
            <span className="nos-section-label">
              04 / SYSTEM ARCHITECTURE
            </span>
            <h2>Technical Architecture</h2>
          </div>

          <div className="nos-architecture">
            <div>
              <Smartphone size={30} />
              <h3>Frontend</h3>
              <p>React + JavaScript + Vite</p>
              <span>Responsive user interface</span>
            </div>

            <div>
              <Cloud size={30} />
              <h3>Backend</h3>
              <p>Node.js + Express + Socket.IO</p>
              <span>APIs and real-time communication</span>
            </div>

            <div>
              <Database size={30} />
              <h3>Data & Storage</h3>
              <p>MySQL + Cloudinary</p>
              <span>Persistent data and media</span>
            </div>
          </div>
        </section>

        <section className="nos-section">
          <div className="nos-section-heading">
            <span className="nos-section-label">
              05 / DEVELOPMENT
            </span>
            <h2>Development Challenges</h2>
          </div>

          <p>
            Key challenges included implementing secure
            authentication, synchronizing messages in real
            time, managing persistent data, handling media
            uploads, and deploying frontend and backend
            services independently.
          </p>
        </section>

        <section className="nos-privacy">
          <ShieldCheck size={32} />
          <h2>Privacy First</h2>
          <p>
            NÓS is a private application. Personal identities,
            private conversations, sensitive information,
            and access credentials are intentionally excluded
            from this portfolio presentation.
          </p>
        </section>

        <section
          className="nos-section nos-video-section"
          id="nos-showcase"
        >
          <div className="nos-video-heading">
            <span className="nos-video-label">
              06 / PROJECT SHOWCASE
            </span>

            <h2>Explore NÓS in Action ❤️</h2>

            <p>
              Watch a guided presentation showcasing
              the application's interface, main features,
              and interactive experiences.
            </p>
          </div>

          <div className="nos-video-container">
            <video controls preload="metadata" playsInline>
              <source
                src="/videos/nos-presentation.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </video>
          </div>

          <p className="nos-video-caption">
            This presentation uses demonstration content
            to protect personal information and user privacy.
          </p>
        </section>
        <ProjectCTA name="NÓS" kind="a web app" />
        <footer className="nos-footer">
          <a href="/#projects">
            <ArrowLeft size={18} />
            Back to Projects
          </a>
          <span>NÓS ❤️ — Full Stack Project</span>
        </footer>
      </div>
    </main>
  );
}
