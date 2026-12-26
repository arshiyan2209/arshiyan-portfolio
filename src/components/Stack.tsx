import { PanelsTopLeft, Braces, Server, Database, Cloud } from "lucide-react";
import { useState } from "react";
const tiers = [
  "User Interface",
  "REST API",
  "Backend Server",
  "Database",
  "Cloud Deployment",
];
const notes = ["React.js", "Express.js", "Node.js", "PostgreSQL", "AWS EC2"];
const icons = [PanelsTopLeft, Braces, Server, Database, Cloud];
export function Stack() {
  const [active, set] = useState(-1);
  return (
    <div className="machine">
      <svg viewBox="0 0 620 600" aria-label="Interactive application layers">
        <defs>
          <linearGradient id="face" x2="0.3" y2="1">
            <stop stopColor="#14203e" />
            <stop offset="1" stopColor="#223969" />
          </linearGradient>
          <linearGradient id="edge">
            <stop stopColor="#305aff" />
            <stop offset=".25" stopColor="#132756" />
            <stop offset=".49" stopColor="#477fff" />
            <stop offset=".51" stopColor="#99d3ff" />
            <stop offset=".7" stopColor="#2443b3" />
            <stop offset="1" stopColor="#517fff" />
          </linearGradient>
          <pattern
            id="grid"
            width="30"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 8 15 0 30 8 15 16Z"
              fill="none"
              stroke="#8ebaff"
              opacity=".25"
              strokeWidth=".65"
            />
          </pattern>
          <path
            id="plate"
            d="M-170 6Q-182 0 -170 -6L-13 -85Q0 -92 13 -85L170 -6Q182 0 170 6L13 85Q0 92 -13 85Z"
          />
        </defs>
        <g
          transform="translate(307 300)"
          fill="none"
          stroke="#5376c8"
          opacity=".55"
        >
          {[-1, 1].map((s) => (
            <g key={s} transform={"scale(" + s + " 1)"}>
              {Array.from({ length: 7 }, (_, i) => (
                <path
                  key={i}
                  className="trace"
                  d={"M0 " + (150 + i * 12) + "l210 -105v-90l84 -42"}
                  transform={"translate(" + i * 8 + " " + -i * 7 + ")"}
                />
              ))}
            </g>
          ))}
          <path
            strokeDasharray="4 6"
            d="M0 -290V290M-176 -205V215M176 -205V215"
          />
        </g>
        {[4, 3, 2, 1, 0].map((i) => {
          const Icon = icons[i],
            s = i % 2 ? -1 : 1;
          return (
            <g key={i} transform={"translate(307 " + (112 + i * 94) + ")"}>
              <g
                className={"layer " + (active === i ? "selected" : "")}
                role="button"
                tabIndex={0}
                aria-label={tiers[i] + " " + notes[i]}
                aria-pressed={active === i}
                onClick={() => set(active === i ? -1 : i)}
                onKeyDown={(e) => {
                  if (["Enter", " "].includes(e.key)) {
                    e.preventDefault();
                    set(active === i ? -1 : i);
                  }
                }}
              >
                <use
                  href="#plate"
                  y="14"
                  fill="url(#edge)"
                  stroke="#5e8eff"
                  className="lit"
                />
                <use href="#plate" y="8" fill="#10215b" stroke="#85bfff" />
                <use
                  href="#plate"
                  fill="url(#face)"
                  stroke="#94beff"
                  strokeWidth="1.6"
                />
                <use href="#plate" fill="url(#grid)" />
                <use
                  href="#plate"
                  transform="scale(.87)"
                  fill="none"
                  stroke="#6388ed"
                  strokeDasharray="3 4"
                />
                <g transform="translate(0 55) scale(1 .5) rotate(45)">
                  <rect
                    x="-30"
                    y="-30"
                    width="60"
                    height="60"
                    rx="9"
                    fill="#305fff"
                    stroke="#a8d9ff"
                  />
                </g>
                <Icon
                  x="-17"
                  y="38"
                  size="34"
                  stroke="white"
                  strokeWidth="1.6"
                  transform="translate(0 13) scale(1 .74)"
                />
                {[-1, 1].map((k) => (
                  <g key={k} transform={"scale(" + k + " 1)"}>
                    <path
                      stroke="#579aff"
                      d="M142 35v66"
                      strokeDasharray="3 4"
                    />
                    <circle
                      className="packet"
                      cx="142"
                      cy="35"
                      r="3"
                      fill="#b8faff"
                    />
                    {[0, 1, 2].map((j) => (
                      <circle
                        key={j}
                        cx={92 + j * 8}
                        cy={53 - j * 4}
                        r="2"
                        fill="#a4ecff"
                      />
                    ))}
                  </g>
                ))}
                <g transform={"scale(" + s + " 1)"}>
                  <path d="M108 16h56l31 -31h94" fill="none" stroke="#799df4" />
                  <circle
                    cx="108"
                    cy="16"
                    r="4"
                    fill="#96cdff"
                    className="lit"
                  />
                </g>
                <text
                  x={s * 290}
                  y="-26"
                  textAnchor={s === 1 ? "end" : "start"}
                  fill="#d0dcfb"
                  fontSize="15"
                >
                  {active === i ? notes[i] : tiers[i]}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
