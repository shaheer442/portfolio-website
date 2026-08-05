const EDUCATION = {
  degree: 'BS Computer Science',
  school: 'University of Gujrat',
  detail: '4th Semester',
  coursework: [
    'Programming Fundamentals',
    'Object-Oriented Programming',
    'Assembly Language',
    'Data Structures & Algorithms',
    'Database Systems',
  ],
};

const CERTIFICATIONS = [
 
  {
    name: 'Web Development Internship Certificate',
    issuer: 'Arch Technologies',
    status: 'In Progress',
  },
  {
    name: 'MERN Stack Web Development',
    issuer: 'Hunarmand Punjab',
    detail: 'React & Node.js Full Stack Development',
    status: 'In Progress',
  },
];

export default function Background() {
  return (
    <section id="background" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">~/background</div>
          <h2>Education & certifications</h2>
        </div>

        <div className="background__grid">
          <div className="edu-card">
            <div className="edu-card__label">education</div>
            <h3>{EDUCATION.degree}</h3>
            <p className="edu-card__school">{EDUCATION.school} — {EDUCATION.detail}</p>
            <div className="edu-card__coursework">
              <span className="edu-card__coursework-label">coursework:</span>
              <div className="tag-row">
                {EDUCATION.coursework.map((course) => (
                  <span key={course} className="tag">{course}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="cert-list">
            <div className="edu-card__label">certifications</div>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} className="cert-row">
                <div className="cert-row__main">
                  <h4 className="cert-row__name">{cert.name}</h4>
                  <p className="cert-row__issuer">
                    {cert.issuer}
                    {cert.detail && <span className="cert-row__detail"> — {cert.detail}</span>}
                  </p>
                </div>
                <span className={`status-pill ${cert.status === 'Completed' ? 'status-pill--done' : 'status-pill--progress'}`}>
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}