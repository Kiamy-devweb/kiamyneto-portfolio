import { useEffect, useRef } from "react";

// Elementos que entram com animação ao fazer scroll
const REVEAL = [
  ".section-heading", ".about-text", ".about-card",
  ".skills-heading", ".skill-card", ".additional-skills",
  ".projects-heading", ".projects-toolbar", ".project-card",
  ".contact-heading", ".contact-message", ".service-card", ".process-step",
  ".contact-link", ".footer-top",
  ".netostore-hero", ".netostore-intro", ".netostore-feature-grid article", ".netostore-detail-card",
  ".netostore-report-section > h2", ".netostore-check-list > div", ".netostore-video-section",
  ".nos-hero", ".nos-section-heading", ".nos-feature", ".nos-highlights > div",
  ".nos-architecture > div", ".nos-privacy", ".nos-video-container", ".project-glance", ".project-cta",
].join(",");

const SPOTLIGHT =
  ".about-card,.skill-card,.project-card,.contact-link,.netostore-detail-card,.netostore-feature-grid article,.nos-feature";

export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // 1) Reveal on scroll (também apanha secções carregadas com lazy)
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

        const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (seen.has(el) || el.classList.contains("in")) return;
        seen.add(el);
        const i = Array.from(el.parentElement?.children ?? []).indexOf(el);
        el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
        el.classList.add("reveal");
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // 2) Barra de progresso do scroll
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 3) Brilho do cursor + spotlight dos cards
    const onMove = (e: PointerEvent) => {
      if (glow.current) {
        glow.current.style.setProperty("--cx", `${e.clientX}px`);
        glow.current.style.setProperty("--cy", `${e.clientY}px`);
      }
      const card = (e.target as HTMLElement).closest<HTMLElement>(SPOTLIGHT);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // 4) Inclinação 3D da foto + botão flutuante depois do hero
    const tilt = (e: PointerEvent) => {
      const f = document.querySelector<HTMLElement>(".hero-image-frame");
      if (!f || window.scrollY > window.innerHeight) return;
      const rx = (e.clientY / window.innerHeight - 0.5) * -10;
      const ry = (e.clientX / window.innerWidth - 0.5) * 14;
      f.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    window.addEventListener("pointermove", tilt, { passive: true });
    const cta = () =>
      fab.current?.classList.toggle("show", window.scrollY > 700);
    window.addEventListener("scroll", cta, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", tilt);
      window.removeEventListener("scroll", cta);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" ref={bar} />
      <div className="cursor-glow" ref={glow} />
      <a href="#contact" className="float-cta" ref={fab}>
        Let’s talk <span>→</span>
      </a>
    </>
  );
}
