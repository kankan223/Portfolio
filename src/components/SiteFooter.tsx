import { ArrowUp } from 'lucide-react';
import { navItems, profile, socialLinks } from '../data/portfolio';
import { scrollToSelector, scrollToTop } from '../lib/scroll';
import { SocialIcon } from './SocialIcon';

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__mark" aria-hidden="true">
            KK
          </span>
          <div>
            <strong>Kankan Kalita</strong>
            <p>{profile.role}</p>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {navItems.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollToSelector(`#${item.id}`)}>
              {item.label}
            </button>
          ))}
        </nav>

        <ul className="site-footer__socials">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                aria-label={`${link.label}: ${link.handle}`}
              >
                <SocialIcon icon={link.icon} size={17} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container site-footer__base">
        <span>© 2026 Kankan Kalita · Assam, India</span>
        <span>NIT Silchar · Class of 2029</span>
        <button type="button" className="site-footer__back" onClick={scrollToTop}>
          Back to the opening sky <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
