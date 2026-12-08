import { useState } from "react";
import { Send } from "lucide-react";

const TYPES = ["Website", "E-commerce", "Web App", "Other"];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [msg, setMsg] = useState("");

  const send = () => {
    const subject = `New project: ${type}${name ? ` — ${name}` : ""}`;
    const body = `Hi Kiamy,\n\nMy name is ${name || "—"}.\nI'm looking for: ${type}.\n\n${msg}\n`;
    window.location.href =
      `mailto:kiamy.webdev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="quick-brief">
      <span className="contact-small-label">QUICK PROJECT BRIEF</span>
      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label="Your name"
      />
      <div className="brief-types">
        {TYPES.map((t) => (
          <button
            type="button"
            key={t}
            className={t === type ? "active" : ""}
            onClick={() => setType(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <textarea
        rows={3}
        placeholder="Tell me a bit about your idea…"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        aria-label="Project description"
      />
      <button type="button" className="brief-send" onClick={send}>
        Send brief <Send size={16} />
      </button>
    </div>
  );
}
