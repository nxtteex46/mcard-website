import Link from "next/link";
import type { Dict, Locale } from "@/lib/dictionaries";

const socials = [
  { label: "Facebook", short: "Fb", href: "https://www.facebook.com/mcardforall" },
  { label: "Instagram", short: "Ig", href: "https://www.instagram.com/mcard.for.all/" },
  { label: "YouTube", short: "Yt", href: "https://www.youtube.com/channel/UCYj_GrpHNOHEufw67lGg69Q" },
  { label: "X", short: "X", href: "https://twitter.com/Mcard_forall" },
];

export default function Footer({ dict, locale }: { dict: Dict; locale: Locale }) {
  const explore = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/promotion`, label: dict.nav.promotion },
    { href: `/${locale}/privileges`, label: dict.nav.privileges },
    { href: `/${locale}/app`, label: dict.nav.app },
    { href: `/${locale}/membership`, label: dict.nav.membership },
  ];

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Link href={`/${locale}`} className="footer__logo" aria-label="M Card">
            <strong>M</strong>
            <span>Card</span>
          </Link>
          <p className="footer__tagline">{dict.footer.tagline}</p>
          <p className="footer__call">
            {dict.footer.call} <strong><a href="tel:027895555">02 789 5555</a></strong>
          </p>
          <div className="footer__social">
            {socials.map((s) => (
              <a href={s.href} target="_blank" rel="noreferrer" key={s.label} aria-label={s.label}>{s.short}</a>
            ))}
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>{dict.footer.explore}</h4>
            {explore.map((e) => (
              <Link href={e.href} key={e.href}>{e.label}</Link>
            ))}
          </div>
          <div className="footer__col">
            <h4>{dict.footer.group}</h4>
            {dict.footer.groupLinks.map((l) => (
              <a href={l.href} target="_blank" rel="noreferrer" key={l.label}>{l.label}</a>
            ))}
          </div>
          <div className="footer__col">
            <h4>{dict.footer.services}</h4>
            {dict.footer.servicesLinks.map((l) => (
              <a href={l.href} target="_blank" rel="noreferrer" key={l.label}>{l.label}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>{dict.footer.copyright}</span>
        <nav>
          {dict.footer.legal.map((l) => (
            <a href={l.href} target="_blank" rel="noreferrer" key={l.label}>{l.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
