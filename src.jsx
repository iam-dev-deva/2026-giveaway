import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Gift,
  ArrowRight,
  CalendarDays,
  Clock3,
  X,
  Menu,
  Plus,
  ShieldCheck,
  PartyPopper,
  Mail,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource/fraunces/latin-700.css";
import "./style.css";
import { end } from "./campaign";

const steps = [
  [
    Gift,
    "Register for free",
    "Enter your name and email to join the giveaway.",
  ],
  [
    PartyPopper,
    "Join the draw",
    "We’ll randomly pick winners after entries close on January 15.",
  ],
  [
    Mail,
    "Check your inbox",
    "Winners will receive an email with details on claiming their festive gifts.",
  ],
];
function Timer({ remaining }) {
  return (
    <section className="timer">
      <h2>
        <Clock3 /> Giveaway ends in
      </h2>
      <div className="digits">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
          <div key={label}>
            {String(
              Math.floor(remaining / [86400, 3600, 60, 1][i]) %
                [10000, 24, 60, 60][i],
            ).padStart(2, "0")}
            <small>{label}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [menu, toggle] = useState(false);
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const remaining = Math.max(0, Math.ceil((end - now) / 1000));
  const register = () => window.location.assign("https://tneseva2026.onrender.com/login");
  return (
    <main id="home">
      <header>
        <a className="brand" href="#home">
          <Gift size={33} />
          Festiva
        </a>
        <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
          <a href="#home">Home</a>
          <a href="#steps">How It Works</a>
          <a href="#faq">FAQs</a>
        </nav>
        <button disabled={!remaining} onClick={register}>
          {remaining ? "Register Now" : "Closed"} <ArrowRight size={18} />
        </button>
        <button
          className="icon mobile"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <section className="hero">
        <div className="copy">
          <strong>
            <CalendarDays size={17} /> ENDS 15 JANUARY 2027
          </strong>
          <h1>
            New Year <span>&amp;</span>
            <br />
            Pongal
            <br />
            <em>Giveaway</em>
          </h1>
          <p>
            Celebrate new beginnings and a bountiful harvest with a chance to
            win exciting festive gifts!
          </p>
          <div className="actions">
            <button disabled={!remaining} onClick={register}>
              <Gift />
              {remaining ? "Register Now" : "Entries Closed"}
              <ArrowRight />
            </button>
            <b>
              <ShieldCheck size={20} /> Free Entry
            </b>
          </div>
        </div>
        <img
          src="/pongal.png"
          alt="Painted Pongal pot surrounded by festive gifts, sugarcane and marigolds"
        />
      </section>
      <Timer remaining={remaining} />
      <section id="steps">
        <h2>How It Works</h2>
        <article>
          {steps.map(([Icon, title, desc]) => (
            <div key={title}>
              <Icon size={36} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </article>
      </section>
      <section id="faq">
        <h2>FAQs</h2>
        {[
          ["Is registration free?", "Yes, no purchase is required."],
          [
            "Can I enter more than once?",
            "Only one entry per email address counts toward the draw.",
          ],
          [
            "When does registration close?",
            "Entries close at midnight IST at the end of January 15, 2027.",
          ],
          ["How will I know if I win?", steps[2][2]],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
