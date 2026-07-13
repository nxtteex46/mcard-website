"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/Reveal";
import type { Dict } from "@/lib/dictionaries";
import {
  highlightPhotos,
  privilegePhotos,
  diningPhotos,
  brandLogos,
  storyPhotos,
} from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- highlights : What's On campaign grid ---------- */
export function Highlights({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section" id="highlights">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.highlights.label}</span>
          <h2 className="section__title gs-reveal">{dict.highlights.title}</h2>
          <p className="section__sub gs-reveal">{dict.highlights.sub}</p>
        </div>
        <a href={dict.highlights.moreHref} target="_blank" rel="noreferrer" className="section__more gs-reveal">View all</a>
      </div>
      <div className="promo__grid">
        {dict.highlights.items.map((item, i) => (
          <a href={item.href} target="_blank" rel="noreferrer" className="promo-card gs-reveal" key={item.name}>
            <div className="promo-card__frame">
              <img className="ph" src={highlightPhotos[i % highlightPhotos.length]} alt="" loading="lazy" />
            </div>
            <span className="promo-card__tag">{item.tag}</span>
            <h3 className="promo-card__name">{item.name}</h3>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- privileges : lifestyle category cards ---------- */
export function Privileges({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section section--alt" id="privileges">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.privileges.label}</span>
          <h2 className="section__title gs-reveal">{dict.privileges.title}</h2>
          <p className="section__sub gs-reveal">{dict.privileges.sub}</p>
        </div>
      </div>
      <div className="cat__grid">
        {dict.privileges.items.slice(0, 8).map((item, i) => (
          <a href={item.href} target="_blank" rel="noreferrer" className="cat-card gs-reveal" key={item.no}>
            <div className="cat-card__frame">
              <img className="ph" src={privilegePhotos[i % privilegePhotos.length]} alt="" loading="lazy" />
            </div>
            <span className="cat-card__arrow" aria-hidden="true">→</span>
            <div className="cat-card__body">
              <div className="cat-card__name">{item.name}</div>
              <p className="cat-card__desc">{item.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- dining : dark horizontal showcase ---------- */
export function Dining({ dict }: { dict: Dict }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const nudge = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".dine-card");
    const step = card ? card.offsetWidth + 20 : 380;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <Reveal as="section" className="section dark" id="dining">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.dining.label}</span>
          <h2 className="section__title gs-reveal">{dict.dining.title}</h2>
          <p className="section__sub gs-reveal">{dict.dining.sub}</p>
        </div>
        <div className="dine__nav gs-reveal">
          <button className="dine__arrow" onClick={() => nudge(-1)} aria-label="Previous">←</button>
          <button className="dine__arrow" onClick={() => nudge(1)} aria-label="Next">→</button>
        </div>
      </div>
      <div className="dine__scroll" ref={scrollRef}>
        {dict.dining.items.map((item, i) => (
          <a href={dict.dining.href} target="_blank" rel="noreferrer" className="dine-card gs-reveal" key={item.name}>
            <div className="dine-card__frame">
              <img className="ph" src={diningPhotos[i % diningPhotos.length]} alt="" loading="lazy" />
              <span className="dine-card__no">{String(i + 1).padStart(2, "0")}</span>
              <div className="dine-card__cap">
                <h3 className="dine-card__name">{item.name}</h3>
                <p className="dine-card__desc">{item.desc}</p>
                <span className="dine-card__link">{dict.dining.cta} <em>→</em></span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- brands : luxury logo wall ---------- */
export function Brands({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section" id="brands">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.brands.label}</span>
          <h2 className="section__title gs-reveal">{dict.brands.title}</h2>
          <p className="section__sub gs-reveal">{dict.brands.sub}</p>
        </div>
        <a href={dict.brands.moreHref} target="_blank" rel="noreferrer" className="section__more gs-reveal">All brands</a>
      </div>
      <div className="brand__grid gs-reveal">
        {brandLogos.map((logo, i) => (
          <div className="brand-cell" key={i}>
            <img src={logo} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- app showcase (dark panel) ---------- */
export function AppShowcase({ dict }: { dict: Dict }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.fromTo(
        ".phone, .appshot",
        { y: 50, rotate: 2 },
        {
          y: -50,
          rotate: -2,
          ease: "none",
          scrollTrigger: { trigger: ref.current, scrub: true, start: "top bottom", end: "bottom top" },
        }
      );
    },
    { scope: ref }
  );

  // Default to the CSS brand-splash phone; switch to the real app image
  // at /public/mcard-app.png only once a client-side probe confirms it
  // exists — so a missing file never shows a broken image.
  const [useReal, setUseReal] = useState(false);
  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setUseReal(true);
    probe.src = "/mcard-app.png";
  }, []);

  return (
    <section className="section section--alt appshow" id="app" ref={ref}>
      <div className="appshow__inner">
        <Reveal>
          <span className="label gs-reveal">{dict.app.label}</span>
          <h2 className="section__title gs-reveal" style={{ marginTop: 20 }}>{dict.app.title}</h2>
          <div className="appfeat">
            {dict.app.features.map((f, i) => (
              <div className="appfeat__item gs-reveal" key={f}>
                <span className="appfeat__no">{String(i + 1).padStart(2, "0")}</span>
                <p className="appfeat__txt">{f}</p>
              </div>
            ))}
          </div>
          <div className="appshow__store gs-reveal">
            <a href="https://itunes.apple.com/th/app/mcard/id640176550" target="_blank" rel="noreferrer" className="btn">App Store</a>
            <a href="https://play.google.com/store/apps/details?id=com.themallgroup.mcard" target="_blank" rel="noreferrer" className="btn">Google Play</a>
          </div>
        </Reveal>
        <div className="phone__wrap">
          {useReal ? (
            <img className="appshot" src="/mcard-app.png" alt="M Card App" />
          ) : (
            <div className="phone">
              <div className="phone__screen">
                <div className="brandscreen" aria-hidden="true">
                  <span className="brandscreen__facet brandscreen__facet--a"></span>
                  <span className="brandscreen__facet brandscreen__facet--d"></span>
                  <span className="brandscreen__facet brandscreen__facet--b"></span>
                  <span className="brandscreen__facet brandscreen__facet--c"></span>
                </div>
                <div className="brandscreen__logo">
                  <span className="brandscreen__m">M</span>
                  <span className="brandscreen__card">CARD</span>
                </div>
                <div className="brandscreen__group">
                  <span>M</span>
                  <span>THE MALL</span>
                  <span>EMPORIUM</span>
                  <span>EMQUARTIER</span>
                  <span>PARAGON</span>
                  <span>M</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- membership : real card images (tiers), CSS mockup fallback ---------- */
// mapped to dict order: Scarlet·Platinum·VIP (combined), Prestige, Expatriate, M Card
const cardSkins = ["scarlet", "pearl", "red", "red"] as const;
const cardImages = [
  "/cards/premium.png",
  "/cards/prestige.png",
  "/cards/Expatriate.png",
  "/cards/mcard.png",
];

export function Membership({ dict }: { dict: Dict }) {
  // default to CSS mockups; swap each card to its real image once the file loads
  const [loaded, setLoaded] = useState<boolean[]>(() => cardImages.map(() => false));
  useEffect(() => {
    cardImages.forEach((src, i) => {
      const probe = new Image();
      probe.onload = () =>
        setLoaded((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      probe.src = src;
    });
  }, []);

  return (
    <Reveal as="section" className="section" id="membership">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.membership.label}</span>
          <h2 className="section__title gs-reveal">{dict.membership.title}</h2>
          <p className="section__sub gs-reveal">{dict.membership.sub}</p>
        </div>
      </div>
      <div className="member__grid">
        {dict.membership.items.map((item, i) => (
          <a href={dict.membership.moreHref} target="_blank" rel="noreferrer" className="member-tile gs-reveal" key={item.name}>
            {loaded[i] ? (
              <div className="card-media" style={{ "--m": `url(${cardImages[i]})` } as CSSProperties}>
                <img className="card-img" src={cardImages[i]} alt={`M Card ${item.name}`} />
                <span className="card-shine" aria-hidden="true" />
              </div>
            ) : (
              <div className={`mini-card mini-card--${cardSkins[i % cardSkins.length]}`}>
                <div className="mini-card__shine"></div>
                <div className="mini-card__top">
                  <span className="mini-card__m">M</span>
                  <span className="mini-card__chip"></span>
                </div>
                <span className="mini-card__word">{item.word}</span>
              </div>
            )}
            <div className="member-tile__info">
              <div className="member-tile__name">
                {item.name}
                <span className="arw" aria-hidden="true">→</span>
              </div>
              <p className="member-tile__perk">{item.benefit}</p>
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- M Power tiers ---------- */
export function MPower({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section section--alt" id="mpower">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.mpower.label}</span>
          <h2 className="section__title gs-reveal">{dict.mpower.title}</h2>
          <p className="section__sub gs-reveal">{dict.mpower.sub}</p>
        </div>
      </div>
      <div className="mpower__grid">
        {dict.mpower.tiers.map((t, i) => (
          <div className={`mpower-card mpower-card--${i} gs-reveal`} key={t.name}>
            <div className="mpower-card__head">
              <span className="mpower-card__dot" aria-hidden="true" />
              <span className="mpower-card__name">{t.name}</span>
            </div>
            <p className="mpower-card__amount">{t.amount}</p>
            <p className="mpower-card__lead">{dict.mpower.spendLead}</p>
            <ul className="mpower-card__perks">
              {t.perks.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- Bangkok Bank M Visa cards : real card art, CSS mockup fallback ---------- */
const bankSkins = ["onyx", "scarlet", "red", "steel", "pearl"] as const;
// real card art at /public/cards/*; maps to dict.bankcards.items order
const bankImages = [
  "/cards/bank-legend.png",
  "/cards/bank-luxe.png",
  "/cards/bank-live.png",
  "/cards/bank-debit.png",
  "/cards/bank-prepaid.png",
];

export function BankCards({ dict }: { dict: Dict }) {
  // default to CSS mockups; swap each card to its real image once the file loads
  const [loaded, setLoaded] = useState<boolean[]>(() => bankImages.map(() => false));
  useEffect(() => {
    bankImages.forEach((src, i) => {
      const probe = new Image();
      probe.onload = () =>
        setLoaded((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      probe.src = src;
    });
  }, []);

  return (
    <Reveal as="section" className="section" id="bankcards">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.bankcards.label}</span>
          <h2 className="section__title gs-reveal">{dict.bankcards.title}</h2>
          <p className="section__sub gs-reveal">{dict.bankcards.sub}</p>
        </div>
      </div>
      <div className="card-lineup">
        {dict.bankcards.items.map((item, i) => (
          <a href={dict.bankcards.moreHref} target="_blank" rel="noreferrer" className="member-tile gs-reveal" key={item.name}>
            {loaded[i] ? (
              <div className="card-media" style={{ "--m": `url(${bankImages[i]})` } as CSSProperties}>
                <img className="card-img" src={bankImages[i]} alt={item.name} />
                <span className="card-shine" aria-hidden="true" />
              </div>
            ) : (
              <div className={`mini-card mini-card--${bankSkins[i % bankSkins.length]}`}>
                <div className="mini-card__shine"></div>
                <div className="mini-card__top">
                  <span className="mini-card__m">M</span>
                  <span className="mini-card__chip"></span>
                </div>
                <span className="mini-card__word">{item.word}</span>
              </div>
            )}
            <div className="member-tile__info">
              <div className="member-tile__name">
                {item.name}
                <span className="arw" aria-hidden="true">→</span>
              </div>
              <p className="member-tile__perk">{item.benefit}</p>
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- M Travel ---------- */
export function Travel({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section" id="travel">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.travel.label}</span>
          <h2 className="section__title gs-reveal">{dict.travel.title}</h2>
          <p className="section__sub gs-reveal">{dict.travel.sub}</p>
        </div>
      </div>
      <div className="travel__grid">
        {dict.travel.partners.map((p) => (
          <div className="travel-card gs-reveal" key={p.name}>
            <span className="travel-card__place">{p.place}</span>
            <h3 className="travel-card__name">{p.name}</h3>
            <p className="travel-card__perk">{p.perk}</p>
          </div>
        ))}
      </div>
      <div className="travel__deals gs-reveal">
        {dict.travel.deals.map((d) => (
          <div className="travel-deal" key={d.name}>
            <span className="travel-deal__name">{d.name}</span>
            <span className="travel-deal__perk">{d.perk}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- M Junior Club ---------- */
export function Junior({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section section--alt" id="junior">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.junior.label}</span>
          <h2 className="section__title gs-reveal">{dict.junior.title}</h2>
          <p className="section__sub gs-reveal">{dict.junior.sub}</p>
        </div>
      </div>
      <div className="junior__stats gs-reveal">
        {dict.junior.stats.map((s) => (
          <div className="junior-stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="junior__grid">
        {dict.junior.perks.map((p, i) => (
          <div className="junior-perk gs-reveal" key={p.name}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
      <div className="junior__partners gs-reveal">
        {dict.junior.partners.map((p) => (
          <span className="junior-partner" key={p}>{p}</span>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- M Story ---------- */
export function Story({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="section" id="story">
      <div className="section__head">
        <div>
          <span className="label gs-reveal">{dict.story.label}</span>
          <h2 className="section__title gs-reveal">{dict.story.title}</h2>
        </div>
        <a href={dict.story.moreHref} target="_blank" rel="noreferrer" className="section__more gs-reveal">View all</a>
      </div>
      <div className="hl__grid">
        {dict.story.items.map((item, i) => (
          <a href={item.href} target="_blank" rel="noreferrer" className="hl-card gs-reveal" key={item.name}>
            <div className="hl-card__frame">
              <img className="ph" src={storyPhotos[i % storyPhotos.length]} alt="" loading="lazy" />
              <div className="hl-card__meta">
                <span className="hl-card__tag">{item.cat}</span>
                <div className="hl-card__name">{item.name}</div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------- join band ---------- */
export function Join({ dict }: { dict: Dict }) {
  return (
    <Reveal as="section" className="join" id="join">
      <div className="join__glow" aria-hidden="true"></div>
      <div className="join__content">
        <h2 className="join__title gs-reveal">
          <em>{dict.join.title1}</em> {dict.join.title2}
        </h2>
        <p className="join__sub gs-reveal">{dict.join.sub}</p>
        <div className="join__cta gs-reveal">
          <a href={dict.join.ctaHref} target="_blank" rel="noreferrer" className="btn btn--solid">{dict.join.cta}</a>
          <a href={dict.join.cta2Href} target="_blank" rel="noreferrer" className="btn btn--ghost">{dict.join.cta2}</a>
        </div>
        <div className="join__facts">
          {dict.join.facts.map((f) => (
            <div className="join__fact gs-reveal" key={f.k}>
              <div className="join__fact-k">{f.k}</div>
              <div className="join__fact-v">{f.v}</div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
