"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import type { Dict } from "@/lib/dictionaries";
import { promoPhotos } from "@/lib/images";

const PAGE_SIZE = 6;

export default function PromoExplorer({ dict }: { dict: Dict }) {
  const p = dict.promo;
  const [cat, setCat] = useState("all");
  const [branch, setBranch] = useState("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [branchOpen, setBranchOpen] = useState(false);
  const branchRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const branchName = (id: string) =>
    p.branches.find((b) => b.id === id)?.name ?? p.everyBranch;

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return p.items
      .map((it, i) => ({ ...it, img: promoPhotos[i % promoPhotos.length] }))
      .filter((it) => cat === "all" || it.cat === cat)
      .filter((it) => branch === "all" || it.branch === "all" || it.branch === branch)
      .filter((it) => !s || it.name.toLowerCase().includes(s) || it.tag.toLowerCase().includes(s));
  }, [p.items, cat, branch, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // reset to page 1 whenever a filter changes
  useEffect(() => setPage(1), [cat, branch, q]);

  // close the branch dropdown on outside click / Escape
  useEffect(() => {
    if (!branchOpen) return;
    const onDown = (e: MouseEvent) => {
      if (branchRef.current && !branchRef.current.contains(e.target as Node)) setBranchOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBranchOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [branchOpen]);

  const goPage = (n: number) => {
    const next = Math.min(Math.max(1, n), totalPages);
    setPage(next);
    const target = topRef.current;
    if (!target) return;
    // route through Lenis when present so its RAF loop doesn't override the scroll
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).lenis;
    if (lenis) lenis.scrollTo(target, { offset: -110 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const anyFilter = cat !== "all" || branch !== "all" || q.trim() !== "";
  const reset = () => {
    setCat("all");
    setBranch("all");
    setQ("");
  };

  return (
    <Reveal as="section" className="section" id="promotions">
      <span ref={topRef} className="promox__anchor" aria-hidden="true" />
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{p.label}</span>
          <h2 className="section__title gs-reveal">{p.title}</h2>
          <p className="section__sub gs-reveal">{p.sub}</p>
        </div>
      </div>

      {/* filter panel : search + branch dropdown + category tabs */}
      <div className="promox__panel gs-reveal">
        <div className="promox__row">
          <div className="promox__search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" strokeLinecap="round" />
            </svg>
            <input
              className="promox__input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={p.searchPlaceholder}
              autoComplete="off"
              aria-label={p.searchPlaceholder}
            />
            {q && (
              <button className="promox__clear" onClick={() => setQ("")} aria-label={p.reset}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" />
                  <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>

          <div className="promox__branch" ref={branchRef}>
            <button
              className="promox__branch-btn"
              onClick={() => setBranchOpen((o) => !o)}
              aria-expanded={branchOpen}
              aria-haspopup="listbox"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
              <span className="promox__branch-cur">
                {branch === "all" ? p.branchLabel : branchName(branch)}
              </span>
              <span className="promox__branch-caret" aria-hidden="true">▾</span>
            </button>
            {branchOpen && (
              <div className="promox__branch-menu" role="listbox" aria-label={p.branchLabel}>
                {p.branches.map((b) => (
                  <button
                    key={b.id}
                    role="option"
                    aria-selected={branch === b.id}
                    className={`promox__branch-opt ${branch === b.id ? "is-active" : ""}`}
                    onClick={() => {
                      setBranch(b.id);
                      setBranchOpen(false);
                    }}
                  >
                    <span>{b.name}</span>
                    {branch === b.id && <span className="promox__branch-check" aria-hidden="true">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="promox__tabs" role="tablist" aria-label={p.categoryLabel}>
          {p.categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={`promox__tab ${cat === c.id ? "is-active" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* count + reset */}
      <div className="promox__meta gs-reveal">
        <span className="promox__count">
          <strong>{filtered.length}</strong> {p.count}
        </span>
        {anyFilter && (
          <button className="promox__reset" onClick={reset}>{p.reset}</button>
        )}
      </div>

      {/* results */}
      {filtered.length === 0 ? (
        <p className="promox__empty">{p.empty}</p>
      ) : (
        <>
          <div className="promo__grid promox__results" key={`${cat}-${branch}-${q}-${current}`}>
            {pageItems.map((item) => (
              <a href={item.href} target="_blank" rel="noreferrer" className="promo-card" key={item.name}>
                <div className="promo-card__frame">
                  <img className="ph" src={item.img} alt="" loading="lazy" />
                  <span className="promo-card__branch">{branchName(item.branch)}</span>
                </div>
                <span className="promo-card__tag">{item.tag}</span>
                <h3 className="promo-card__name">{item.name}</h3>
              </a>
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="promox__pager gs-reveal" aria-label="Pagination">
              <button
                className="promox__pg promox__pg--nav"
                disabled={current === 1}
                onClick={() => goPage(current - 1)}
                aria-label={p.prev}
              >
                <em aria-hidden="true">←</em> <span>{p.prev}</span>
              </button>
              <div className="promox__pages">
                {pages.map((n) => (
                  <button
                    key={n}
                    className={`promox__pg ${n === current ? "is-active" : ""}`}
                    aria-current={n === current ? "page" : undefined}
                    onClick={() => goPage(n)}
                  >
                    {String(n).padStart(2, "0")}
                  </button>
                ))}
              </div>
              <button
                className="promox__pg promox__pg--nav"
                disabled={current === totalPages}
                onClick={() => goPage(current + 1)}
                aria-label={p.next}
              >
                <span>{p.next}</span> <em aria-hidden="true">→</em>
              </button>
            </nav>
          )}
        </>
      )}
    </Reveal>
  );
}
