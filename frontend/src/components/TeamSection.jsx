const TEAM = [
  {
    initials: "KS",
    name: "Kiriprasath S.",
    role: "Project Lead & Full Stack Developer",
    desc: "Leads architecture, frontend and backend integration end-to-end.",
    lead: true,
    color: "var(--green)",
  },
  {
    initials: "VK",
    name: "Vimal Kumar",
    role: "Frontend Developer",
    desc: "Builds the React UI, components and the dashboard experience.",
    color: "#2563EB",
  },
  {
    initials: "JG",
    name: "Jenish Gajera",
    role: "Backend Developer",
    desc: "Implements the Express REST API and business logic.",
    color: "#CA8A04",
  },
  {
    initials: "N",
    name: "Nitin",
    role: "Database & Integration Developer",
    desc: "Designs the MongoDB schema and connects frontend to backend.",
    color: "#7C3AED",
  },
];

export default function TeamSection() {
  return (
    <div className="team-grid">
      {TEAM.map((m) => (
        <div className={`member ${m.lead ? "lead" : ""}`} key={m.name}>
          <div className="avatar" style={{ background: m.color }}>{m.initials}</div>
          <h4>{m.name}</h4>
          <div className="role">{m.role}</div>
          <div className="desc">{m.desc}</div>
          {m.lead && <span className="lead-tag">Project Lead</span>}
        </div>
      ))}
    </div>
  );
}
