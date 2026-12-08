
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, Code, Camera } from "lucide-react";

const ROLES = ["Full-Stack Developer", "React & TypeScript", "Node.js & PHP", "Problem Solver"];
const STACK = ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Vite", "Node.js", "PHP", "MySQL", "Git & GitHub"];

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= to) clearInterval(t);
    }, 160);
    return () => clearInterval(t);
  }, [to]);
  return <>{n}</>;
}

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, c = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let delay = del ? 40 : 85;
      if (!del && c === word.length) { del = true; delay = 1400; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}


export default function Home() {
  const role = useTypewriter(ROLES);

  return (
    <>
    <section className="hero" id="home">
      <div className="hero-content">

        <span className="hero-tag">
          <span className="status-dot"></span>
          JUNIOR FULL-STACK DEVELOPER
        </span>

        <h1>
          KIAMY <span>NETO.</span>
        </h1>

        <p className="hero-role">
          I'm a <b>{role}</b><span className="caret" />
        </p>

        <h2>
          Building digital experiences.
          <br />
          Creating with purpose.
        </h2>

        <p className="hero-description">
          Passionate about technology, creative development
          and building meaningful digital solutions.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">
            Start a project <ArrowUpRight size={18} />
          </a>

          <a href="#projects" className="btn-secondary">
            Explore my work <ArrowDown size={18} />
          </a>
        </div>

        <div className="hero-avail">
          <span className="status-dot"></span>
          Available for freelance projects
        </div>

        <div className="hero-stats">
          <div><strong><CountUp to={3} />+</strong><span>Projects built</span></div>
          <div><strong><CountUp to={10} />+</strong><span>Technologies</span></div>
          <div><strong>Full</strong><span>Stack, end-to-end</span></div>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/Kiamy-devweb"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code size={20} />
          </a>

          <a
            href="https://instagram.com/eukiamyneto"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Camera size={20} />
          </a>
        </div>

      </div>

      <div className="hero-image-wrapper">
        <div className="hero-image-frame">
          <img
          src="/kiamy-profile-small.webp"
          alt="Kiamy Neto"
          width={1536}
          height={2048}
          fetchPriority="high"
          decoding="async"
        />
        </div>

        <span className="hero-chip chip-a">React · TypeScript</span>
        <span className="hero-chip chip-b">PHP · MySQL</span>

        <span className="hero-image-caption">
          PORTFOLIO / 2026
        </span>
      </div>
    </section>

    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...STACK, ...STACK].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
    </>
  );
}
