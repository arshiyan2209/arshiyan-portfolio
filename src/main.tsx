import { createRoot } from "react-dom/client";
import { useState, lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Copy,
  Menu,
  X,
  MapPin,
  ChevronsDown,
} from "lucide-react";
import { Stack } from "./components/Stack";
import { Skills, System } from "./sections/System";
import { me, jobs, stats } from "./data/profile";
import repos from "./data/repos.json";
import { useMotion } from "./hooks/useMotion";
import "./styles/main.css";
const Work = lazy(() => import("./sections/Work"));
function Links() {
  return (
    <div className="social">
      <a href={me.github}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1A11 11 0 0 0 8.5 22.45c.55.1.75-.24.75-.53v-2c-3 .65-3.7-1.3-3.7-1.3-.5-1.3-1.22-1.64-1.22-1.64-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14 1 1.68 2.56 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.45-.28-5-1.22-5-5.45 0-1.2.42-2.2 1.12-2.97-.12-.28-.5-1.4.11-2.93 0 0 .92-.3 3.02 1.13a10.4 10.4 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.53.23 2.65.11 2.93.7.77 1.13 1.77 1.13 2.97 0 4.24-2.6 5.17-5.04 5.45.4.34.75 1 .75 2v3c0 .3.2.64.76.54A11 11 0 0 0 12 1" />
        </svg>
        GitHub <ArrowUpRight />
      </a>
      <a href={me.linkedin}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M2 2h20v20H2zM5 10h3v9H5zm1.5-5a1.6 1.6 0 1 0 .01 0M10 10h3v1.3c1-2.2 6-2.5 6 2.6V19h-3v-4.5c0-2.7-3-2.7-3 0V19h-3z"
          />
        </svg>
        LinkedIn <ArrowUpRight />
      </a>
    </div>
  );
}
function Resume() {
  return (
    <a className="btn" href={me.resume} download="Mohammad_Arshiyan_Resume.pdf">
      <Download />
      Download Resume
    </a>
  );
}
function App() {
  const [menu, toggle] = useState(false),
    [copy, msg] = useState("Copy Email"),
    [all, expand] = useState(false);
  useMotion();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap flex justify-between items-center">
          <a href="#home" aria-label="Home" onClick={() => toggle(false)}>
            <img width="52" height="36" src="/ma.svg" alt="MA" />
          </a>
          <nav className={menu ? "open" : ""}>
            {[
              "Home",
              "About",
              "Skills",
              "Work",
              "Experience",
              "System",
              "GitHub",
            ].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => toggle(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="btn talk" href="#contact" onClick={() => toggle(false)}>
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <div className="progress" />
      </header>
      <main className="wrap">
        <section id="home">
          <div className="hero">
            <div className="intro">
              <div className="role">
                <i />
                {me.role}
              </div>
              <h1>
                {me.name.split(" ")[0]}
                <br />
                <span>{me.name.split(" ")[1]}</span>
              </h1>
              <p>{me.intro}</p>
              <div className="actions">
                <a className="btn primary" href="#work">
                  View My Work <ArrowDown />
                </a>
                <Resume />
              </div>
              <Links />
            </div>
            <Stack />
          </div>
          <div className="base">
            <a href="#about">
              <ChevronsDown />
              Scroll to explore
            </a>
            <span>
              <MapPin />
              {me.city}
            </span>
          </div>
        </section>
        <section id="about">
          <small>01 / About me</small>
          <div className="split">
            <h2>
              From interface
              <br />
              to infrastructure.
            </h2>
            <div>
              <p>{me.about}</p>
              <p>
                At United University, my student pass system helped staff verify
                event entry and reject duplicate scans.
              </p>
            </div>
          </div>
          <div className="flex gap-10">
            {stats.map(([n, label]) => (
              <div key={label}>
                <strong>
                  <span className="counter">{n}</span>+
                </strong>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </section>
        <Skills />
        <Suspense fallback={<section id="work">Loading projects…</section>}>
          <Work />
        </Suspense>
        <section id="experience">
          <small>04 / Career</small>
          <h2>Experience</h2>
          <div className="timeline">
            <div className="line" />
            {jobs.map(([org, title, date, ...body]) => (
              <article key={org} className="split">
                <div>
                  <small>{date}</small>
                  <h3>{org}</h3>
                  <h4>{title}</h4>
                </div>
                <div>
                  {body.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <System />
        <section id="github">
          <small>06 / GitHub snapshot</small>
          <h2>Public repositories</h2>
          <p>
            {repos.length} repositories ·{" "}
            {Array.from(
              new Set(repos.map((r) => r.language).filter(Boolean)),
            ).join(" / ")}
          </p>
          {repos.slice(0, all ? repos.length : 4).map((r) => (
            <a key={r.name} className="repo" href={me.github + "/" + r.name}>
              <div>
                {r.name}
                <p>{r.description}</p>
              </div>
              <small>
                {r.language} · {r.pushed_at.slice(0, 10)}
              </small>
              <ArrowUpRight />
            </a>
          ))}
          <button className="btn mt-6" onClick={() => expand(!all)}>
            {all ? "Show fewer" : "Show all repositories"}
          </button>
        </section>
        <section className="split">
          <div>
            <small>07 / Education</small>
            <h3>{me.education}</h3>
            <p>{me.school}</p>
          </div>
          <div>
            <small>Certifications</small>
            {me.certs.map((c) => (
              <p key={c}>{c}</p>
            ))}
          </div>
        </section>
        <section id="contact">
          <small>08 / Contact</small>
          <h2>Let’s Build Something Meaningful.</h2>
          <a className="email" href={"mailto:" + me.email}>
            {me.email} ↗
          </a>
          <div className="actions">
            <button
              className="btn primary"
              aria-live="polite"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(me.email);
                  msg("Copied");
                } catch {
                  msg("Select the address above");
                }
                setTimeout(() => msg("Copy Email"), 2500);
              }}
            >
              <Copy />
              {copy}
            </button>
            <Resume />
          </div>
          <Links />
        </section>
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
