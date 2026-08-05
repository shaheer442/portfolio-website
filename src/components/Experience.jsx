export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">~/experience</div>
          <h2>Where I've worked</h2>
        </div>

        <div className="timeline">
          <div className="timeline__marker">
            <span className="timeline__dot"></span>
            <span className="timeline__line"></span>
          </div>

          <div className="timeline__content">
            <div className="timeline__header">
              <div>
                <h3>Web Development Intern</h3>
                <p className="timeline__company">Arch Technologies</p>
              </div>
              <span className="timeline__dates">Jul 2026 — Present</span>
            </div>

            <ul className="timeline__list">
              <li>Contributing to real production web development work as part of the internship team.</li>
              <li>Applying HTML and CSS to build and maintain functional, structured web pages.</li>
              <li>Gaining hands-on exposure to professional development workflows and team collaboration.</li>
              <li>Using this experience to shape a transition toward backend-focused software engineering.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}