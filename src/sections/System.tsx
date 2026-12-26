import { useState, useRef, useEffect } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps, skills } from "../data/profile";
export function Skills() {
  const [current, set] = useState<readonly [string, string]>([
    "React.js",
    skills.Frontend["React.js"],
  ]);
  return (
    <section id="skills">
      <small>02 / Tools</small>
      <h2>Technical ecosystem</h2>
      <div className="skillgrid">
        <aside aria-live="polite">
          <h3>{current[0]}</h3>
          <p>{current[1]}</p>
        </aside>
        <div>
          {Object.entries(skills).map(([group, items]) => (
            <div
              key={group}
              className={"group " + (current[0] in items ? "on" : "")}
            >
              <h4>{group}</h4>
              {Object.entries(items).map(([name, desc]) => (
                <button
                  key={name}
                  aria-pressed={current[0] === name}
                  onMouseEnter={() => set([name, desc])}
                  onClick={() => set([name, desc])}
                  onFocus={() => set([name, desc])}
                >
                  {name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function System() {
  const ref = useRef<HTMLElement>(null),
    [step, set] = useState(0),
    [mode, change] = useState("scroll");
  useEffect(() => {
    if (mode === "scroll") {
      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start: "top 15%",
        end: "bottom 85%",
        onUpdate: (self) => set(Math.min(7, Math.floor(self.progress * 8))),
      });
      set(Math.min(7, Math.floor(trigger.progress * 8)));
      return () => trigger.kill();
    }
  }, [mode]);
  useEffect(() => {
    if (mode === "play") {
      const timer = setTimeout(() => {
        if (step === 7) change("paused");
        else set(step + 1);
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [step, mode]);
  return (
    <section id="system" ref={ref}>
      <div className="story">
        <small>05 / Request lifecycle</small>
        <h2>How I Build Software</h2>
        <div className="split">
          <div className="path" data-mode={mode}>
            <svg viewBox="0 0 300 240" preserveAspectRatio="none" aria-hidden>
              <path
                d="M75 30H225V90H75V150H225V210H75"
                stroke="#4266ba"
                fill="none"
                strokeDasharray="4 4"
              />
              <circle
                r="3.5"
                fill="#97ceff"
                style={{
                  transform:
                    "translate(" +
                    [75, 225, 225, 75, 75, 225, 225, 75][step] +
                    "px," +
                    (30 + 60 * Math.floor(step / 2)) +
                    "px)",
                }}
              />
            </svg>
            {steps.map(([title], i) => (
              <button
                className={step >= i ? "done" : ""}
                aria-pressed={step === i}
                key={title}
                onClick={() => {
                  change("paused");
                  set(i);
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <div>
            <small>0{step + 1} / 08</small>
            <h3>{steps[step][0]}</h3>
            <p className="min-h-20">{steps[step][1]}</p>
            <div className="flex gap-2 flex-wrap">
              <button
                className="btn"
                onClick={() => {
                  set(0);
                  change("play");
                }}
              >
                <RotateCcw />
                Replay
              </button>
              <button
                className="btn"
                onClick={() => change(mode === "paused" ? "play" : "paused")}
              >
                {mode === "paused" ? (
                  <>
                    <Play />
                    Play
                  </>
                ) : (
                  <>
                    <Pause />
                    Pause
                  </>
                )}
              </button>
              {mode !== "scroll" && (
                <button className="btn" onClick={() => change("scroll")}>
                  Use scroll
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
