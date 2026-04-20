"use client";

import { useEffect } from "react";

const objects = [
  { name: "WH-1000XM6",    brand: "Sony",      cat: "3C Device", price: "$420",     img: "/uploads/item-01.png",           imgStyle: { width: "170px", height: "auto" } },
  { name: "Lattissima One", brand: "Nespresso", cat: "Kitchen",   price: "$280",     img: "/uploads/item-02.png",           imgStyle: { width: "130px", height: "auto" } },
  { name: "Sonnet",         brand: "MODE",      cat: "3C Device", price: "$295",     img: "/uploads/item-03.png",           imgStyle: { width: "160px", height: "auto" } },
  { name: "MX Master 3S",  brand: "Logitech",  cat: "3C Device", price: "$105",     img: "/uploads/item-04.png",           imgStyle: { width: "150px", height: "160px", objectFit: "contain" as const } },
  { name: "Tadpole",        brand: "Opal",      cat: "3C Device", price: "$220",     img: "/uploads/item-05.png",           imgStyle: { width: "170px", height: "165px", objectFit: "contain" as const } },
  { name: "GRIII",          brand: "RICOH",     cat: "3C Device", price: "$1,300",   img: "/uploads/item-06-1e26f23b.png",  imgStyle: { width: "160px", height: "auto" } },
];

const APP_STORE_URL = "https://apps.apple.com/au/app/mythings-personal-inventory/id6752805842";

export default function Home() {
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav className="nav" id="nav">
        <div className="nav-inner">
          <div className="brand">
            <div className="brand-mark">
              <img src="/uploads/app icon.jpg" alt="MyThings icon" />
            </div>
            MyThings: Personal Inventory
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#value">Philosophy</a>
            <a href="#download">Download</a>
          </div>
          <a href={APP_STORE_URL} className="nav-cta" target="_blank" rel="noopener noreferrer">Get the app →</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-meta">
          <span><span className="dot">●</span>&nbsp;&nbsp;MYTHINGS &nbsp;/&nbsp; PERSONAL INVENTORY</span>
          <span>v 1.2 &nbsp;·&nbsp; ios &nbsp;·&nbsp; 2026</span>
        </div>

        <h1>Everything<br /><em>Matters.</em></h1>

        <div className="hero-row">
          <p className="hero-lede">
            Cherish every object, keep them <b>beautifully stored.</b> MyThings is a personal inventory for the things you own — photographed, catalogued, and always at hand.
          </p>
          <div className="hero-actions">
            <a href={APP_STORE_URL} className="btn-primary" target="_blank" rel="noopener noreferrer">
              Download for iOS
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#features" className="btn-ghost">See how it works</a>
          </div>
        </div>

        {/* Object grid */}
        <div className="object-grid">
          {objects.map((o) => (
            <div className="obj" key={o.name}>
              <div className="obj-img">
                <img src={o.img} alt={o.name} loading="lazy" style={{ mixBlendMode: "multiply", ...o.imgStyle }} />
              </div>
              <div className="obj-info">
                <div className="obj-meta-line">
                  {o.brand}<span className="sep">·</span>{o.cat}
                </div>
                <div className="obj-bottom">
                  <span className="obj-name-main">{o.name}</span>
                  <span className="obj-price">{o.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* FEATURES */}
      <section id="features">
        <div className="sec-rule">
          <span>§ &nbsp; Features</span>
          <span>Three principles</span>
        </div>
        <h2 className="sec-title">A quiet system <em>for the things that matter.</em></h2>

        <div className="features">
          <div className="feature">
            <div className="f-text">
              <div className="f-num">01 / 03</div>
              <h3>Get things organized.</h3>
              <p>Sort your belongings into clean, minimal categories — books, ceramics, keys, the small treasures on your desk. Names you choose, hierarchies you control.</p>
            </div>
            <div className="f-visual">
              <img src="/uploads/img-1.png" alt="Get things organized" />
            </div>
          </div>

          <div className="feature">
            <div className="f-text">
              <div className="f-num">02 / 03</div>
              <h3>Upload with ease.</h3>
              <p>Take a photo or drop in an image — the background disappears automatically, leaving only the object. Every item ends up looking like it belongs in a catalog.</p>
            </div>
            <div className="f-visual">
              <img src="/uploads/img-2-7aa73298.png" alt="Upload with ease" />
            </div>
          </div>

          <div className="feature">
            <div className="f-text">
              <div className="f-num">03 / 03</div>
              <h3>View beyond order.</h3>
              <p>Show your objects in a tidy grid, a scannable list, or arrange them freely on a canvas — like spreading them across a table to see what you really have.</p>
            </div>
            <div className="f-visual">
              <img src="/uploads/img-3.png" alt="View beyond order" />
            </div>
          </div>
        </div>
      </section>

      {/* VALUE */}
      <section id="value" className="value">
        <div className="kicker">— Core value —</div>
        <h2>Everything <em>matters.</em></h2>
        <p>Cherish every object. Keep them beautifully stored. The things you choose to live with deserve a quiet place of their own.</p>
      </section>

      {/* CTA / DOWNLOAD */}
      <section id="download" className="cta">
        <div className="cta-mark">
          <img src="/uploads/app icon.jpg" alt="MyThings" />
        </div>
        <h2>Begin your <em>personal inventory.</em></h2>
        <p>MyThings is free to download. Your collection lives privately on your device.</p>

        <div className="download-row">
          <a href={APP_STORE_URL} className="ios-btn" target="_blank" rel="noopener noreferrer">
            <span className="apple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            </span>
            <span className="stack">
              <span className="small">Download on the</span>
              <span className="big">App Store</span>
            </span>
          </a>
        </div>

        <div className="req" style={{ marginTop: "20px" }}>requires ios 17 · 18 mb · free</div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="foot-inner">
          <div>© 2026 MyThings — A quiet place for what you own.</div>
          <div className="links">
            <a href="#">Privacy</a>
            <a href="#">Press kit</a>
            <a href="#">hello@mythings.app</a>
          </div>
        </div>
      </footer>
    </>
  );
}
