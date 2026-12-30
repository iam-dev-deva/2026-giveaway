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
import { end, networks } from "./campaign";

const steps = [
[
    Gift,
    "By January 15",
    "Join free with your mobile number and network to claim your guaranteed recharge and gift plan.",
  ],
  [
    PartyPopper,
    "January 16",
    "Every eligible entry is confirmed for the plan, everyone gets a recharge and gift.",
  ],
  [
    Mail,
    "January 17",
    "Participants receive a message or call with recharge confirmation and Pongal gift",
  ],
];

function Timer({ remaining }) {
  return (
    <section className="timer">
      <h2>
        <Clock3 />{" "}
        {remaining ? "Registration deadline in" : "Registration deadline passed"}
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
const destination = new URL("https://tneseva2026.onrender.com/login");

function Registration({ closed }) {
  const dialog = React.useRef(null);
  function open() {
    dialog.current.showModal();
  }

  function submit(event) {
    event.preventDefault();
    if (closed) return;
    window.location.assign(destination.href);
  }

  return (
    <>
      <button disabled={closed} onClick={open}>
        <Gift />{" "}
        {closed ? "Entries Closed" : "Register Now"}{" "}
        <ArrowRight />
      </button>
      <dialog ref={dialog} aria-labelledby="register-title">
        <button
          className="icon close"
          aria-label="Close"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <h2 id="register-title">
          registration <span lang="ta">பொங்கல் பரிசுத் திட்டம்</span>
        </h2>
        <form onSubmit={submit}>
          <label>
            Mobile network
            <select name="network" required defaultValue="">
              <option value="" disabled>
                Select network
              </option>
              {networks.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Mobile number (+91)
            <input
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              required
              placeholder="10-digit mobile number"
            />
          </label>
          <button>SUBMIT</button>
        </form>
      </dialog>
    </>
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
  return (
    <main id="home">
      <header>
        <a className="brand" href="#home">
          <Gift size={33} />
          TVK
        </a>
        <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
          <a href="#home">Home</a>
          <a href="#steps">Plan Details</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="cta" href="#plan">
          Prize Plan <ArrowRight size={18} />
        </a>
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
            <CalendarDays size={17} /> REGISTRATION CLOSE &middot; 15 JAN 2027
          </strong>
          <h1>
            TVK Pongal
            <br />
            <em> Registration</em>
          </h1>
          <p lang="ta">பொங்கல் பரிசுத் திட்டம்</p>
          {/* <p>
            Celebrate the harvest with a proposed community draw for 25 Pongal
            gift hampers.
          </p> */}
          <div className="actions">
            <Registration closed={!remaining} />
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
      <section id="plan">
        <h2>பொங்கல் பரிசுத் திட்டம்</h2>
        <p>
          Each proposed hamper includes a clay pot, a sweet Pongal kit with
          rice, jaggery and cashews, and a set of kolam powders with Recharge.
        </p>
      </section>
      <section id="steps">
        <h2>Plan Details</h2>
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
          [
            "Can I enter more than once?",
            "The plan allows one free entry per mobile number.",
          ],
          [
            "When does registration close?",
            "The proposed entry period runs through January 15, 2027, India Standard Time.",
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
