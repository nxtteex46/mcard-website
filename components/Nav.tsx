"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Search from "@/components/Search";
import type { Dict, Locale } from "@/lib/dictionaries";

type Item = { label: string; href?: string; children?: { label: string; href: string }[] };

export default function Nav({ dict, locale }: { dict: Dict; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const home = `/${locale}`;
  const items: Item[] = [
    { label: dict.nav.home, href: home },
    { label: dict.nav.promotion, href: `/${locale}/promotion` },
    {
      label: dict.nav.services,
      children: [
        { label: dict.nav.travel, href: `/${locale}/travel` },
        { label: dict.nav.junior, href: `/${locale}/junior` },
        { label: dict.nav.story, href: `/${locale}/story` },
      ],
    },
    { label: dict.nav.membership, href: `/${locale}/membership` },
    { label: dict.nav.app, href: `/${locale}/app` },
  ];

  const isActive = (href: string) =>
    href === home ? pathname === home : pathname === href || pathname.startsWith(href + "/");

  const renderLinks = (mobile = false) =>
    items.map((it) => {
      if (it.children) {
        const active = it.children.some((c) => isActive(c.href));
        return (
          <div className={`nav__item nav__item--drop${active ? " is-current" : ""}`} key={it.label}>
            <button type="button" aria-haspopup="true">
              {it.label}
              <span className="nav__caret" aria-hidden="true">▾</span>
            </button>
            <div className="nav__drop">
              {it.children.map((c) => (
                <Link key={c.href} href={c.href} className={isActive(c.href) ? "is-current" : ""}>
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        );
      }
      return (
        <Link
          key={it.href}
          href={it.href!}
          className={isActive(it.href!) ? "is-current" : ""}
          aria-current={isActive(it.href!) ? "page" : undefined}
        >
          {it.label}
        </Link>
      );
    });

  const lang = (
    <div className="lang" aria-label="Language">
      <Link href="/th" className={locale === "th" ? "is-active" : ""}>TH</Link>
      <Link href="/en" className={locale === "en" ? "is-active" : ""}>EN</Link>
    </div>
  );

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__inner">
        <Link href={home} className="nav__logo" aria-label="M Card">
          <span className="nav__logo-m">M</span>
          <span className="nav__logo-word">Card</span>
        </Link>

        <nav className="nav__links">{renderLinks()}</nav>

        <div className="nav__actions">
          <Search dict={dict} locale={locale} />
          {lang}
          <Link href={`/${locale}/membership`} className="nav__cta">
            {dict.nav.join}
          </Link>
        </div>

        <button
          className="nav__burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      <nav className="nav__mobile">
        {renderLinks(true)}
        <Link href={`/${locale}/membership`} className="nav__cta">
          {dict.nav.join}
        </Link>
        {lang}
      </nav>
    </header>
  );
}
