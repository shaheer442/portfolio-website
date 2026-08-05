export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">© {new Date().getFullYear()} Shaheer Ahmed. Built with React.</p>
        <p className="footer__text footer__text--dim">~/home/shaheer/portfolio</p>
      </div>
    </footer>
  );
}