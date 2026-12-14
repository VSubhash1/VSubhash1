import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-bar">
      <span>
        &copy; {year} {PROFILE.name} &middot; {PROFILE.role}
      </span>
      <span>{PROFILE.location}</span>
      <a href="#top" className="footer-back-top">
        Back to top ↑
      </a>
    </footer>
  );
}
