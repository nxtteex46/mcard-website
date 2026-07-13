"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import type { Dict, Locale } from "@/lib/dictionaries";

type Entry = { title: string; cat: string; href: string; external?: boolean };

export default function Search({ dict, locale }: { dict: Dict; locale: Locale }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const index: Entry[] = useMemo(() => {
    const L = `/${locale}`;
    const page = dict.search.cats.page;
    const service = dict.search.cats.service;
    const list: Entry[] = [
      { title: dict.nav.home, cat: page, href: L },
      { title: dict.nav.promotion, cat: page, href: `${L}/promotion` },
      { title: dict.nav.travel, cat: service, href: `${L}/travel` },
      { title: dict.nav.junior, cat: service, href: `${L}/junior` },
      { title: dict.nav.story, cat: service, href: `${L}/story` },
      { title: dict.nav.membership, cat: page, href: `${L}/membership` },
      { title: dict.nav.app, cat: page, href: `${L}/app` },
    ];
    dict.promo.items.forEach((it) =>
      list.push({ title: it.name, cat: dict.promo.label, href: it.href, external: true })
    );
    dict.highlights.items.forEach((it) =>
      list.push({ title: it.name, cat: dict.highlights.label, href: it.href, external: true })
    );
    dict.privileges.items.forEach((it) =>
      list.push({ title: `${it.name} — ${it.desc}`, cat: dict.privileges.label, href: it.href, external: true })
    );
    dict.membership.items.forEach((it) =>
      list.push({ title: it.name, cat: dict.membership.label, href: `${L}/membership` })
    );
    dict.bankcards.items.forEach((it) =>
      list.push({ title: it.name, cat: dict.bankcards.label, href: `${L}/membership` })
    );
    dict.mpower.tiers.forEach((it) =>
      list.push({ title: `M Power ${it.name}`, cat: dict.mpower.label, href: `${L}/membership` })
    );
    dict.travel.partners.forEach((it) =>
      list.push({ title: `${it.name} · ${it.place}`, cat: dict.travel.label, href: `${L}/travel` })
    );
    dict.dining.items.forEach((it) =>
      list.push({ title: it.name, cat: dict.dining.label, href: `${L}/story` })
    );
    return list;
  }, [dict, locale]);

  // matches for the current query, before the category filter is applied
  const matched = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return index.filter(
      (x) => x.title.toLowerCase().includes(s) || x.cat.toLowerCase().includes(s)
    );
  }, [q, index]);

  // category filter pills, derived from the categories that actually matched
  const cats = useMemo(() => {
    const seen: string[] = [];
    matched.forEach((m) => {
      if (!seen.includes(m.cat)) seen.push(m.cat);
    });
    return seen;
  }, [matched]);

  const results = useMemo(
    () => (filter === "all" ? matched : matched.filter((m) => m.cat === filter)).slice(0, 20),
    [matched, filter]
  );

  // reset selection + filter whenever the result set changes
  useEffect(() => setActive(0), [q, filter]);
  useEffect(() => {
    if (!cats.includes(filter) && filter !== "all") setFilter("all");
  }, [cats, filter]);

  const go = (r: Entry) => {
    setOpen(false);
    if (r.external) window.open(r.href, "_blank", "noopener,noreferrer");
    else router.push(r.href);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = "";
    setQ("");
    setFilter("all");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  // keep the active row scrolled into view
  useEffect(() => {
    listRef.current
      ?.querySelectorAll(".search__item")
      [active]?.scrollIntoView({ block: "nearest" });
  }, [active, results]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = results[active];
      if (r) go(r);
    }
  };

  // split a title so the matched span can be highlighted
  const mark = (title: string) => {
    const s = q.trim();
    if (!s) return title;
    const i = title.toLowerCase().indexOf(s.toLowerCase());
    if (i < 0) return title;
    return (
      <>
        {title.slice(0, i)}
        <mark className="search__mark">{title.slice(i, i + s.length)}</mark>
        {title.slice(i + s.length)}
      </>
    );
  };

  return (
    <>
      <button className="nav__search" aria-label={dict.nav.search} onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" strokeLinecap="round" />
        </svg>
      </button>

      {open && createPortal(
        <div className="search" role="dialog" aria-modal="true">
          <button className="search__close" aria-label="Close" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" />
              <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" />
            </svg>
          </button>
          <div className="search__inner">
            <div className="search__field">
              <svg className="search__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                className="search__input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={dict.search.placeholder}
                autoComplete="off"
              />
            </div>

            {/* category filter pills */}
            {q && cats.length > 1 && (
              <div className="search__filters">
                <button
                  className={`search__pill ${filter === "all" ? "is-active" : ""}`}
                  onClick={() => setFilter("all")}
                >
                  {dict.search.all} <span className="search__pill-n">{matched.length}</span>
                </button>
                {cats.map((c) => (
                  <button
                    key={c}
                    className={`search__pill ${filter === c ? "is-active" : ""}`}
                    onClick={() => setFilter(c)}
                  >
                    {c} <span className="search__pill-n">{matched.filter((m) => m.cat === c).length}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="search__results" ref={listRef}>
              {!q && (
                <div className="search__suggest">
                  <p className="search__hint">{dict.search.hint}</p>
                  <span className="search__suggest-label">{dict.search.suggestLabel}</span>
                  <div className="search__suggest-row">
                    {dict.search.suggestions.map((s) => (
                      <button key={s} className="search__suggest-chip" onClick={() => setQ(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {q && results.length === 0 && (
                <p className="search__hint">{dict.search.empty} “{q}”</p>
              )}
              {q && results.length > 0 && (
                <div className="search__count">
                  {results.length} {dict.search.count} · <span>{dict.search.tip}</span>
                </div>
              )}
              {results.map((r, i) => (
                <button
                  key={`${r.href}-${i}`}
                  className={`search__item ${i === active ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                >
                  <span className="search__item-cat">{r.cat}</span>
                  <span className="search__item-title">{mark(r.title)}</span>
                  <span className="search__item-arrow" aria-hidden="true">{r.external ? "↗" : "→"}</span>
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
