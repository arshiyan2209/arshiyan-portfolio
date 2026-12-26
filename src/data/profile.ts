export const me = {
  name: "Mohammad Arshiyan",
  role: "Full Stack Engineer",
  city: "Prayagraj, India",
  email: "arshyanansari9@gmail.com",
  github: "https://github.com/arshiyan2209",
  linkedin: "https://www.linkedin.com/in/mohammad-arshiyan-957295314/",
  resume: "/resume.pdf",
  intro:
    "I build scalable applications, reliable APIs, and seamless digital experiences.",
  about:
    "I’m a full stack engineer based in Prayagraj, India, pursuing a Bachelor of Computer Applications at United University. I build SaaS products from the first database schema to the deployed React interface. My backend work includes REST APIs, authentication, authorization and cloud deployment on AWS.",
  education: "Bachelor of Computer Applications — Computer Science",
  school: "United University, Prayagraj · 2024–2027",
  certs: [
    "Oracle AI Foundations Associate Certification",
    "Hack2Skill Hackathon Certificate",
  ],
};
export const stats = [
  ["1.5", "Years of hands-on experience"],
  ["10", "SaaS applications shipped"],
];
export const jobs = [
  [
    "FRX Labs",
    "Full Stack Engineer",
    "June 2025 – Present",
    "Shipped 10+ SaaS applications with responsive React interfaces and Node.js REST APIs. Designed MongoDB and PostgreSQL schemas and implemented authentication and access controls.",
    "Managed testing, debugging, deployment on AWS EC2 and Lightsail, and ongoing maintenance.",
  ],
  [
    "Skill Sharp",
    "Back End Developer",
    "December 2024 – June 2025",
    "Built Node.js and Express APIs backed by MongoDB and SQL. Integrated external APIs to automate data ingestion.",
    "Implemented authentication, request validation and unit tests. Debugged and optimized backend code.",
  ],
];
export const skills = {
  Frontend: {
    "React.js": "Render reusable components as state changes.",
    "Next.js": "Route pages and render React on the server.",
    JavaScript: "Handle browser events and asynchronous requests.",
    HTML5: "Structure accessible pages with semantic elements.",
    CSS3: "Adapt layout and motion to the viewport.",
    "Tailwind CSS": "Compose consistent responsive styles with utilities.",
  },
  Backend: {
    "Node.js": "Handle concurrent network requests with asynchronous I/O.",
    "Express.js": "Route HTTP requests through middleware.",
    TypeScript: "Check data contracts during development.",
    Python: "Automate workflows and build command-line tools.",
    "REST APIs": "Expose resources through HTTP methods and status codes.",
    "JWT Authentication": "Verify signed tokens before protected operations.",
    WebSockets: "Stream updates over persistent connections.",
    "Joi Validation": "Check request payloads against schemas.",
    "API Security": "Enforce permissions and limit abusive traffic.",
  },
  Databases: {
    MongoDB: "Store nested documents for application records.",
    PostgreSQL: "Enforce relationships and transactional updates.",
    Redis: "Cache frequently requested values in memory.",
    Supabase: "Connect applications to managed PostgreSQL and auth.",
    SQL: "Join and aggregate relational records.",
    "Mongoose ODM": "Model and validate MongoDB documents in Node.js.",
  },
  "Cloud & DevOps": {
    "AWS EC2": "Host services on configurable virtual machines.",
    "AWS Lightsail": "Deploy small applications on bundled instances.",
    "AWS S3": "Store and serve uploaded files.",
    Docker: "Package runtime dependencies in containers.",
    Git: "Track changes and merge branches.",
    GitHub: "Collaborate through pull requests.",
    "GitHub Actions": "Automate repository checks and builds.",
    "CI/CD": "Test changes and deliver releases consistently.",
    Postman: "Exercise endpoints and inspect responses.",
  },
};
export const projects = [
  {
    title: "Synergy Entry",
    stack: "React · JavaScript · Supabase",
    problem:
      "At United University events, staff needed to check student passes and prevent repeat entry.",
    solution:
      "I built a one-time pass flow that teachers can verify with a PIN.",
    flow: ["Student", "React pass", "Teacher check", "Supabase"],
    detail:
      "Generating a pass starts its expiry window. A teacher verifies the pass before admitting the student. The system updates the verification status automatically so a second scan or an expired pass cannot grant entry.",
    status: "Used by United University",
  },
  {
    title: "URL Shortener with Analytics",
    stack: "Node.js · Express.js · MongoDB · Joi",
    problem:
      "Long links are difficult to share and give the sender little insight into traffic.",
    solution:
      "Custom short URLs redirect visitors while recording clicks and referrers.",
    flow: ["Express", "Joi", "Controller", "MongoDB"],
    detail:
      "Joi validates the destination before the MVC controller creates a mapping with optional expiry. On a visit, the service resolves the alias, checks expiry and redirects. Daily click counts and traffic sources show when and where a link was used.",
    status: "Backend project",
  },
  {
    title: "Binance Futures Trading Bot",
    stack: "Python · Binance Futures Testnet API",
    problem:
      "Testing order parameters by hand makes input mistakes difficult to diagnose.",
    solution:
      "A Python command-line client validates market and limit orders before sending them to Testnet.",
    flow: ["CLI", "Validation", "Testnet", "Log"],
    detail:
      "The CLI checks order type and quantity and requires a price for limit orders. The client logs responses and handles exceptions so failures can be traced without storing API keys in the source.",
    repo: "binance-futures-trading-bot",
    status: "Testnet project",
  },
  {
    title: "GymOS",
    status: "Multi-tenant SaaS",
    problem:
      "Gym staff need to check members in, track attendance and follow up on renewals.",
    solution:
      "GymOS brings membership records, QR check-ins and billing into one workspace for each gym.",
    stack: "Memberships · Staff management · Analytics",
    flow: ["QR scan", "Membership", "Attendance", "Analytics"],
    detail:
      "At reception, a QR scan connects a visit to a membership. Managers can review attendance alongside billing, manage staff and use automated reminders to follow up with members. The simulation shows how a visit changes the daily attendance count.",
  },
];
export const moreWork = [
  {
    title: "Gym Management System",
    repo: "gym-management-system1",
    category: "Applications",
  },
  {
    title: "CUH Hostel Management System",
    repo: "cuh-hostel-management-system",
    category: "Applications",
  },
  {
    title: "Farewell Verification Site",
    repo: "Farewell-verification-site",
    category: "Applications",
  },
  {
    title: "Developer Profile & Portfolio",
    repo: "arshiyan2209",
    category: "Applications",
  },
  {
    title: "Skill ROI Planner",
    repo: "skill-roi-planner",
    category: "Learning tools",
  },
  {
    title: "Learning Budget Optimizer",
    repo: "Learning-Budget-Optimizer",
    category: "Learning tools",
  },
  {
    title: "AWD Lab Assignment",
    repo: "awd-lab-assignment",
    category: "Coursework",
  },
  { title: "AWD Practice", repo: "AWD-practice", category: "Coursework" },
  { title: "DSBI Lab Assignment", category: "Coursework" },
];
export const steps = [
  ["Interface", "A teacher taps Verify on a student pass."],
  ["REST API", "React sends a POST request with the pass ID."],
  ["Authentication", "Middleware checks the session and teacher permissions."],
  ["Backend", "The service checks the expiry and one-time entry rules."],
  ["Database", "A conditional update marks an unused pass as admitted."],
  [
    "Response",
    "The API returns the new status or a conflict for a repeat scan.",
  ],
  ["Render", "React shows the result and disables the used pass."],
  [
    "Cloud",
    "A cloud instance hosts the API and connects it to persistent storage.",
  ],
];
