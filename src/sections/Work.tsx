import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { me, projects, moreWork } from "../data/profile";
import repos from "../data/repos.json";
import { ArrowUpRight, Play, RotateCcw } from "lucide-react";
function Sequence({ lines }: { lines: string[] }) {
  const [step, set] = useState(0),
    reduced = useReducedMotion();
  useEffect(() => {
    if (step > 0 && step < lines.length) {
      const timer = setTimeout(() => set(step + 1), 850);
      return () => clearTimeout(timer);
    }
  }, [step, lines.length]);
  return (
    <>
      <div aria-live="polite" className="log">
        {lines.slice(0, step).map((line) => (
          <motion.div
            key={line}
            initial={{ x: reduced ? 0 : -10 }}
            animate={{ x: 0 }}
          >
            {line}
          </motion.div>
        ))}
        {!step && "Ready to run"}
        <span className="cursor">_</span>
      </div>
      <button
        className="btn primary"
        disabled={step > 0 && step < lines.length}
        onClick={() => set(reduced ? lines.length : 1)}
      >
        {step === lines.length ? <RotateCcw /> : <Play />}
        {step === lines.length ? "Replay" : "Run simulation"}
      </button>
    </>
  );
}
function Shorten() {
  const [url, set] = useState(
      "https://example.org/events/student-registration",
    ),
    [slug, show] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        show(
          "https://ma.example/" +
            Array.from(url)
              .reduce((v, c) => (v * 31 + c.charCodeAt(0)) >>> 0, 7)
              .toString(36),
        );
      }}
    >
      <label>
        Destination URL
        <input
          type="url"
          required
          pattern="https?://.+"
          value={url}
          onChange={(e) => {
            set(e.target.value);
            show("");
          }}
        />
      </label>
      <button className="btn primary">Shorten URL</button>
      {slug && (
        <div aria-live="polite" className="mt-5">
          {slug}
          <p>24 clicks · 16 direct · 8 social</p>
          {[4, 8, 12].map((n, i) => (
            <div key={n} className="flex items-center gap-3">
              Day {i + 1}
              <motion.span
                className="bar"
                initial={{ width: 0 }}
                animate={{ width: n * 5 + "%" }}
              />
              {n}
            </div>
          ))}
        </div>
      )}
    </form>
  );
}
function ProjectIndex() {
  const [filter, select] = useState("All");
  return (
    <div className="mt-20">
      <h3>More projects</h3>
      <div className="tabs" role="group" aria-label="Filter projects">
        {["All", ...new Set(moreWork.map((item) => item.category))].map(
          (label) => (
            <button
              key={label}
              aria-pressed={label === filter}
              onClick={() => select(label)}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <div aria-live="polite">
        {moreWork
          .filter((item) => filter === "All" || item.category === filter)
          .map((item) => {
            const repo = repos.find((r) => r.name === item.repo);
            const label = (
              <>
                <div>{item.title}</div>
                <small>{repo?.language || item.category}</small>
              </>
            );
            return repo ? (
              <a
                className="repo"
                key={item.title}
                href={me.github + "/" + repo.name}
              >
                {label}
                <ArrowUpRight />
              </a>
            ) : (
              <div className="repo" key={item.title}>
                {label}
              </div>
            );
          })}
      </div>
    </div>
  );
}
export default function Work() {
  const [index, set] = useState(0),
    p = projects[index];
  return (
    <section id="work">
      <small>03 / Portfolio</small>
      <h2>Featured projects</h2>
      <div className="tabs">
        {projects.map((item, i) => (
          <button
            key={item.title}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            0{i + 1} / {item.title}
          </button>
        ))}
      </div>
      <div key={index} className="split mt-10">
        <div>
          <small>{p.status}</small>
          <h3>{p.title}</h3>
          <p>
            {p.problem} {p.solution}
          </p>
          <p className="stack">{p.stack}</p>
          <details>
            <summary>Read case study</summary>
            <p>{p.detail}</p>
          </details>
          {p.repo && (
            <a className="btn" href={me.github + "/" + p.repo}>
              Source code <ArrowUpRight />
            </a>
          )}
        </div>
        <div className="console">
          <small>
            ● Simulated{" "}
            {["entry check", "analytics", "Testnet CLI", "gym check-in"][index]}
          </small>
          <div className="flow">
            {p.flow.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          {index === 1 ? (
            <Shorten />
          ) : (
            <Sequence
              lines={
                index === 0
                  ? [
                      "Student · Demo 001",
                      "Pass issued · expires in 5 min",
                      "Teacher PIN verified",
                      "Entry approved",
                      "Status updated → Used",
                      "Second scan → Duplicate rejected",
                    ]
                  : index === 3
                    ? [
                        "Demo Gym · 18 visits today",
                        "QR scanned · Demo member 019",
                        "Membership active",
                        "Check-in recorded",
                        "Attendance updated → 19 visits today",
                      ]
                    : [
                        "$ python bot.py",
                        "> BUY BTCUSDT LIMIT 0.01 @ 50000",
                        "Input validated",
                        "Testnet → Order accepted",
                        "Log saved · simulation only",
                      ]
              }
            />
          )}
        </div>
      </div>
      <ProjectIndex />
    </section>
  );
}
