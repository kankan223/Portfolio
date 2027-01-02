import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { navItems, profile, socialLinks } from '../data/portfolio';
import { scrollToSelector, scrollToTop } from '../lib/scroll';
import { SocialIcon } from './SocialIcon';

const socialHandles = socialLinks.filter((link) => link.icon !== 'mail');

/** Cinematic end card: a glowing monogram, the name and role, then real links. */
export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__aura" aria-hidden="true" />

      <div className="container site-footer__outro">
        <span className="site-footer__mark" aria-hidden="true">
          KK
        </span>
        <p className="site-footer__name">Kankan Kalita</p>
        <p className="site-footer__role">{profile.role}</p>

        <ul className="site-footer__socials" aria-label="Social links">
          {socialHandles.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label}: ${link.handle}`}
              >
                <SocialIcon icon={link.icon} size={15} />
                <span>{link.handle}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="site-footer__actions">
          <a className="site-footer__contact" href={`mailto:${profile.email}`}>
            <Mail size={16} aria-hidden="true" />
            <span>Start a conversation</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button type="button" className="site-footer__back" onClick={scrollToTop}>
            Back to the opening sky <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="container site-footer__base">
        <span>© 2026 Kankan Kalita · {profile.location}</span>
        <nav className="site-footer__nav" aria-label="Footer navigation">
          {navItems.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollToSelector(`#${item.id}`)}>
              {item.label}
            </button>
          ))}
        </nav>
        <span>NIT Silchar · Class of 2029</span>
      </div>
    </footer>
  );
}
