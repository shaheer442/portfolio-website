const PROJECTS = [
  {
    id: '01',
    name: 'Bank Database System',
    stack: ['MySQL'],
    role: 'Designer & Developer',
    description: 'Designed a relational schema and wrote queries to manage account and transaction data for a banking system.',
    outcome: 'A banking database that reliably tracks accounts and transactions — designed the schema from scratch and wrote all queries to keep data consistent and fast to retrieve.',
  },
  {
    id: '02',
    name: 'Bank Management System',
    stack: ['C++', 'OOP'],
    role: 'Developer',
    description: 'A modular banking application built using core Object-Oriented Programming principles — classes for accounts, transactions, and customer records.',
    outcome: 'Applied encapsulation and modular design to keep the system maintainable and extensible.',
  },
  {
    id: '03',
    name: 'Bank Management System',
    stack: ['Assembly Language'],
    role: 'Developer',
    description: 'A low-level implementation of core banking logic, working directly with registers and memory to handle account operations.',
    outcome: 'Deepened understanding of how high-level banking logic maps to low-level machine operations.',
  },
  {
    id: '04',
    name: 'Contact Management System',
    stack: ['C++'],
    role: 'Developer',
    description: 'A structured contact management application handling file storage and retrieval of contact records.',
    outcome: 'Implemented file handling for persistent, structured data storage without a database.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">~/projects</div>
          <h2>Things I've built</h2>
        </div>

        <div className="ledger">
          <div className="ledger__head">
            <span className="ledger__col ledger__col--id">id</span>
            <span className="ledger__col ledger__col--name">project</span>
            <span className="ledger__col ledger__col--stack">stack</span>
            <span className="ledger__col ledger__col--role">role</span>
          </div>

          {PROJECTS.map((project) => (
            <details key={project.id} className="ledger__row">
              <summary className="ledger__summary">
                <span className="ledger__col ledger__col--id">{project.id}</span>
                <span className="ledger__col ledger__col--name">{project.name}</span>
                <span className="ledger__col ledger__col--stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag tag--sm">{tech}</span>
                  ))}
                </span>
                <span className="ledger__col ledger__col--role">{project.role}</span>
                <span className="ledger__chevron">▾</span>
              </summary>
              <div className="ledger__detail">
                <p><span className="ledger__detail-label">description:</span> {project.description}</p>
                <p><span className="ledger__detail-label">outcome:</span> {project.outcome}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}