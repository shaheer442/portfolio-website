const SKILL_GROUPS = [
  {
    label: 'Languages & Tech',
    skills: ['C++', 'Assembly Language', 'HTML', 'CSS', 'SQL', 'Python (Learning)', 'Django (Learning)'],
  },
  {
    
    label: 'Concepts',
    skills: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Database Design', 'Problem Solving'],
  },
  {
    label: 'tools',
    
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">~/skills</div>
          <h2>What I work with</h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skills-group">
              <div className="skills-group__path">{group.path}</div>
              <h3 className="skills-group__label">{group.label}</h3>
              <div className="tag-row">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}