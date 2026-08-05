const CONTACT_LINKS = [
  { label: 'email', value: 'ashaheer442@gmail.com', href: 'mailto:ashaheer442@gmail.com' },
  { label: 'linkedin', value: 'linkedin.com/in/shaheer-ahmed-cs', href: 'https://linkedin.com/in/shaheer-ahmed-cs' },
  { label: 'github', value: 'github.com/shaheer-dev', href: 'https://github.com/shaheer-dev' },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <div className="container">
        <div className="contact">
          <div className="eyebrow">~/contact</div>
          <h2>Let's build something.</h2>
          <p className="contact__sub">Open to internships, collaborations, and backend-focused opportunities. Based in Gujranwala, Punjab, Pakistan — happy to work remote.</p>

          <div className="contact__links">
            {CONTACT_LINKS.map((link) => {
              const isExternal = link.href.startsWith('http');
              return (
                <a key={link.label} href={link.href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} className="contact__link">
                  <span className="contact__link-label">{link.label}</span>
                  <span className="contact__link-value">{link.value}</span>
                  <span className="contact__link-arrow">→</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}