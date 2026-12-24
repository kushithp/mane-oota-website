import { useEffect, useRef, useState } from "react";
import ART from "./art.json";
import { SITE } from "./config";
export const tel = `tel:${SITE.phone}`;
export const Svg = ({ i }) => (
  <span
    style={{ display: "contents" }}
    dangerouslySetInnerHTML={{ __html: ART[i] }}
  />
);
export const Ph = ({ v, l }) =>
  v ? (
    <>{v}</>
  ) : (
    <span className="ph" style={{ color: "#2b1a14" }}>
      [{l}]
    </span>
  );
export function Art({ color, label, photo }) {
  if (photo) return <img src={photo} alt={label} loading="lazy" />;
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label + " (placeholder)"}
    >
      <rect width="400" height="300" fill="#963F32" />
      <path
        d="M-10 190C90 110 300 100 410 170 330 270 100 300-10 190Z"
        fill="#3b6b2f"
      />
      <ellipse cx="200" cy="170" rx="85" ry="55" fill={color} />
      <ellipse cx="200" cy="162" rx="55" ry="32" fill="#fff" opacity=".25" />
      <text
        x="200"
        y="40"
        textAnchor="middle"
        fill="#F4E9D5"
        fontFamily="Cormorant Garamond,serif"
        fontSize="26"
      >
        {label}
      </text>
    </svg>
  );
}
export function Reveal({ children, className = "" }) {
  const r = useRef();
  const [on, set] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      set(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(r.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={r} className={`rv ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}
export function Loader() {
  const [d, s] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => s(true), 600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div id="load" className={d ? "done" : ""} aria-hidden="true">
      <h2>MANE OOTA</h2>
    </div>
  );
}
export function Header() {
  const [o, s] = useState(false);
  const headerRef = useRef(null),
    buttonRef = useRef(null);
  useEffect(() => {
    if (!o) return;
    const key = (e) => {
      if (e.key === "Escape") {
        s(false);
        buttonRef.current?.focus();
      }
    };
    const outside = (e) => {
      if (!headerRef.current?.contains(e.target)) s(false);
    };
    const desktop = window.matchMedia("(min-width: 1051px)");
    const resize = () => {
      if (desktop.matches) s(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", resize);
    };
  }, [o]);
  const L = [
    ["home", "Home"],
    ["menu", "Our Menu"],
    ["about", "About Us"],
    ["gallery", "Gallery"],
    ["location", "Location"],
  ];
  return (
    <header ref={headerRef}>
      <div className="wrap">
        <a className="logo" href="#home" aria-label="Mane Oota home">
          <img src="/art/logo-house.png" alt="" aria-hidden="true" />
          <span className="lt">
            <b>MANE OOTA</b>
            <i>Authentic Mangalorean Food</i>
          </span>
        </a>
        <nav id="main-nav" className={o ? "open" : ""} aria-label="Main">
          <ul>
            {L.map(([id, t]) => (
              <li key={id}>
                <a href={"#" + id} onClick={() => s(false)}>
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn gold hdr-call" href={tel}>
          Order Now
        </a>
        <button
          ref={buttonRef}
          type="button"
          className="burger"
          aria-label={o ? "Close menu" : "Open menu"}
          aria-controls="main-nav"
          aria-expanded={o}
          onClick={() => s(!o)}
        >
          {o ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
export function Lightbox({ item, onClose }) {
  const closeRef = useRef(null),
    onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (!item) return;
    const previous = document.activeElement,
      overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [item]);
  if (!item) return null;
  return (
    <div
      id="lb"
      className="on"
      role="dialog"
      aria-modal="true"
      aria-label={"Image viewer: " + item.label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        ×
      </button>
      <div>
        <Art color={item.color} label={item.label} photo={item.photo} />
      </div>
    </div>
  );
}
