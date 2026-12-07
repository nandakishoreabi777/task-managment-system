export default function AboutSection() {
  return (
    <div className="about-grid">
      <div className="panel">
        <h2>Overview</h2>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          A full-stack task manager that lets users create, view, update, delete, search and
          filter tasks across three statuses: Pending, In Progress and Completed.
        </p>
      </div>
      <div className="panel">
        <h2>Problem statement</h2>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Teams often manage daily tasks through sticky notes, spreadsheets or chat apps, which
          are easy to lose track of. This project centralizes task tracking in one place.
        </p>
      </div>
      <div className="panel">
        <h2>Objectives</h2>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Build a reliable CRUD task manager with search and status filtering, backed by a
          persistent database and a clean REST API.
        </p>
      </div>
      <div className="panel">
        <h2>Technology stack</h2>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Frontend: React.js, JSX, HTML5, CSS3, ES6.
          <br />Backend: Node.js, Express.js.
          <br />Database: MongoDB with Mongoose.
          <br />Tools: VS Code, Postman, Git/GitHub, Chrome DevTools.
        </p>
      </div>
    </div>
  );
}
