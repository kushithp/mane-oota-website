import { useState } from "react";
import { SITE } from "./config";
import {
  MENU,
  PRICES,
  PHOTOS,
  DISH_PHOTOS,
  CHEF_PHOTOS,
  COL,
  GALLERY,
} from "./data";
import { tel, Svg, Ph, Art, Reveal, Header, Lightbox } from "./components";
const mapsDir = `https://www.google.com/maps/dir/?api=1&destination=${SITE.mapQuery}`;
const mapsOpen = `https://maps.google.com/?q=${SITE.mapQuery}`;
const CATS = [
  ["Breakfast", "Breakfast"],
  ["Lunch: Mane Oota Meals", "Lunch"],
  ["Mangalorean Specials", "Specials"],
  ["Cold Beverages", "Beverages"],
];
const Link = ({ v, l }) =>
  v ? (
    <a href={v} target="_blank" rel="noopener">
      {l}
    </a>
  ) : (
    <Ph l={l} />
  );
function Menu({ k, setK }) {
  const keys = Object.keys(MENU);
  const [dish, setDish] = useState(null);
  const activePhoto =
    (k === "Chef's Specials" && dish && CHEF_PHOTOS[dish]) ||
    (dish && DISH_PHOTOS[dish]);
  const activeLabel = dish || k;
  return (
    <section className="sec" id="menu">
      <div className="wrap">
        <h2 className="t" id="menu-heading" tabIndex="-1">
          Full Menu
        </h2>
        <p className="sub">
          Freshly prepared daily. Call us to order takeaway.
        </p>
        <div className="tabs" role="group" aria-label="Menu categories">
          {keys.map((x) => (
            <button
              key={x}
              aria-pressed={x === k}
              onClick={() => {
                setK(x);
                setDish(null);
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="menu" key={k}>
          <div className="pic">
            <Art color={COL[k]} label={activeLabel} photo={activePhoto} />
          </div>
          <ul className="items">
            {MENU[k].map((n) => {
              const photo =
                (k === "Chef's Specials" && CHEF_PHOTOS[n]) ||
                DISH_PHOTOS[n];
              return (
                <li
                  key={n}
                  className={dish === n ? "active" : ""}
                  onMouseEnter={() => setDish(n)}
                >
                  <button
                    type="button"
                    className="dish-select"
                    onClick={() => setDish(n)}
                    onFocus={() => setDish(n)}
                  >
                    <div className="dish-info">
                      {photo && (
                        <img
                          className="dish-thumb"
                          src={photo}
                          alt={n}
                          loading="lazy"
                        />
                      )}
                      <span>{n}</span>
                    </div>
                    <i>{PRICES[n] || "Price: to be added"}</i>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
function Gallery() {
  const [sel, setSel] = useState(null);
  return (
    <section className="sec" id="gallery">
      <div className="wrap">
        <h2 className="t">Food Gallery</h2>
        <p className="sub">Click any image to enlarge.</p>
        <div className="gal">
          {GALLERY.map((g) => (
            <button
              key={g.label}
              aria-label={"View " + g.label}
              onClick={() => setSel(g)}
            >
              <Art color={g.color} label={g.label} photo={g.photo} />
              <span>{g.label}</span>
            </button>
          ))}
        </div>
        <Lightbox item={sel} onClose={() => setSel(null)} />
      </div>
    </section>
  );
}
export default function App() {
  const d = SITE.designer,
    s = SITE.social;
  const [cat, setCat] = useState(Object.keys(MENU)[0]);
  const goMenu = (k) => {
    setCat(k);
    document.getElementById("menu").scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    document.getElementById("menu-heading").focus({ preventScroll: true });
  };
  return (
    <>
      <Header />
      <main>
        <section className="hero2" id="home">
          <div className="wrap">
            <div>
              <h1>MANE OOTA</h1>
              <span className="tag">Taste the Tradition of Tulunadu</span>
              <p className="lead">
                Authentic Mangalorean food,
                <br />
                made with love and tradition.
              </p>
              <div className="cta">
                <a className="pill" href="#menu">
                  Explore Menu <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <img
              className="photo"
              src="/images/hero-spread.jpg"
              alt="Authentic Mangalorean food spread on a banana leaf with neer dosa, boiled rice, chicken curry, and coastal sides"
            />
          </div>
          <img
            className="birds"
            src="/art/birds.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="palm-tr"
            src="/art/palm-top-right.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="frieze-img"
            src="/art/frieze-dancers.png"
            alt=""
            aria-hidden="true"
          />
        </section>

        <section className="home-menu" id="menu-home">
          <img
            className="palm-l"
            src="/art/palm-left-cream.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="palm-r"
            src="/art/palm-right-cream.png"
            alt=""
            aria-hidden="true"
          />
          <div className="wrap">
            <div className="sec-title">
              <h2>Our Menu</h2>
            </div>
            <p className="sub">A perfect blend of coastal flavours</p>
            <div className="cards">
              {CATS.map(([key, label]) => (
                <button
                  key={key}
                  className="card"
                  onClick={() => goMenu(key)}
                  aria-label={"Open " + label + " menu"}
                >
                  {PHOTOS[key] ? (
                    <div className="card-img">
                      <img
                        src={PHOTOS[key]}
                        alt={label + " dishes"}
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <div className="card-foot">
                    <span>{label}</span>
                    <b aria-hidden="true">→</b>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="about2" id="about">
          <div className="wrap">
            <Reveal>
              <h2>About MANE OOTA</h2>
              <p>
                A homely restaurant bringing the rich flavours of Tulunadu to
                your plate. Experience authentic Mangalorean cuisine in a warm
                and welcoming ambience.
              </p>
              <a className="pill" href="#heritage">
                Know More <span aria-hidden="true">→</span>
              </a>
            </Reveal>
            <img
              className="dancer"
              src="/art/dancer-sun.png"
              alt=""
              aria-hidden="true"
            />
            <div className="gal-col">
              <div className="gal-head">
                <h3>Our Gallery</h3>
                <a href="#gallery">View All →</a>
              </div>
              <p>A glimpse of our food &amp; ambience</p>
              <div className="gal-thumbs">
                {[
                  {
                    label: "Chicken Pulimunchi",
                    photo: "/images/neer-dosa-chicken-pulimunchi.jpg",
                  },
                  {
                    label: "Traditional Mangalorean meal",
                    photo: "/images/fish-meals.jpg",
                  },
                  {
                    label: "Restaurant ambience",
                    photo: "/images/hero-spread.jpg",
                  },
                ].map((g) => (
                  <a
                    href="#gallery"
                    key={g.label}
                    aria-label={"View gallery: " + g.label}
                  >
                    <img src={g.photo} alt={g.label} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="foot2" aria-label="Restaurant information">
          <div className="wrap">
            <div className="f-brand">
              <img src="/art/logo-house.png" alt="" aria-hidden="true" />
              <div>
                <b>MANE OOTA</b>
                <i>Authentic Mangalorean Food</i>
              </div>
            </div>
            <div>
              <h3>Find Us</h3>
              <p>
                Lakshmi Complex, Old Gate,
                <br />
                Sullia, Karnataka 574239
              </p>
            </div>
            <div>
              <h3>Follow Us</h3>
              <p>
                <Link v={s.instagram} l="Instagram" />    
              </p>
            </div>
            <div className="f-map">
              <iframe
                title="Mane Oota location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${SITE.mapQuery}&output=embed`}
              />
              <a
                className="pill small"
                target="_blank"
                rel="noopener"
                href={mapsDir}
              >
                Get Directions <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="f-cred">
              <span>© Mane Oota. All rights reserved.</span>
              <span>
                Designed &amp; Developed By <Ph v={d.name} l="Designer name" />{" "}
                · <Ph v={d.role} l="Role" /> ·{" "}
                <Link v={d.portfolio} l="Portfolio" /> ·{" "}
                <Link v={d.linkedin} l="LinkedIn" /> ·{" "}
                <Link v={d.instagram} l="Instagram" />
              </span>
            </div>
          </div>
        </section>

        <Menu k={cat} setK={setCat} />
        <section className="chef">
          <div className="wrap">
            <h2>Chef's Specials</h2>
            <ul>
              {MENU["Chef's Specials"].map((x) => (
                <li key={x}>
                  {(CHEF_PHOTOS[x] || DISH_PHOTOS[x]) && (
                    <div className="chef-pic">
                      <img
                        src={CHEF_PHOTOS[x] || DISH_PHOTOS[x]}
                        alt={x}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="add">
              Optional add-ons: {MENU["Optional Add-ons"].join(", ")}
            </p>
          </div>
        </section>
        <Gallery />
        <section
          className="sec heritage"
          id="heritage"
          style={{ background: "#ecdcc0" }}
        >
          <div className="wrap">
            <Reveal>
              <h2>Our Tulunadu heritage</h2>
              <p>
                Mane Oota draws on the food and culture of coastal Karnataka,
                the land of Tulunadu. Yakshagana, the night-long dance-drama of
                the coast, and Bhoota Kola, the ritual worship of guardian
                spirits, are living traditions of the region.
              </p>
              <p>
                The white line drawings on this site are inspired by folk
                wall-painting. They borrow its style, which is a separate
                tradition from the art of Tulunadu.
              </p>
            </Reveal>
            <Svg i={4} />
          </div>
        </section>
        <section className="sec take" id="takeaway">
          <div className="wrap">
            <h2 className="t" style={{ color: "var(--ink)" }}>
              Takeaway: call to order
            </h2>
            <p>
              We do not take online orders. Pick your dishes from the menu and
              call us.
            </p>
            <ol className="steps">
              <li>Browse the menu and choose your dishes.</li>
              <li>Tap Call to order.</li>
              <li>Tell us your order. We confirm it and your pickup time.</li>
              <li>We prepare and pack it. You collect it.</li>
            </ol>
            <a className="btn dark" href={tel}>
              Call to order
            </a>
            <p className="note">
              Phone: <Ph v={SITE.phoneDisplay} l="PHONE NUMBER, to be added" />
            </p>
          </div>
        </section>
        <section className="sec loc" id="location">
          <div className="wrap">
            <div>
              <h2 className="t">Find us</h2>
              <p>
                MANE OOTA
                <br />
                Lakshmi Complex, Old Gate,
                <br />
                Sullia, Karnataka 574239, India.
              </p>
              <p className="cta">
                <a
                  className="btn dark"
                  target="_blank"
                  rel="noopener"
                  href={mapsDir}
                >
                  Get directions
                </a>
                <a
                  className="btn dark"
                  style={{ background: "transparent", color: "var(--green)" }}
                  target="_blank"
                  rel="noopener"
                  href={mapsOpen}
                >
                  Open in Google Maps
                </a>
              </p>
            </div>
            <iframe
              className="map"
              title="Mane Oota on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${SITE.mapQuery}&output=embed`}
            />
          </div>
        </section>
        <section className="sec contact" id="contact">
          <div className="wrap">
            <h2 style={{ fontSize: "clamp(2.2rem,5vw,3rem)" }}>Contact</h2>
            <dl>
              <dt>Phone</dt>
              <dd>
                <Ph v={SITE.phoneDisplay} l="PHONE NUMBER" />
              </dd>
              <dt>Address</dt>
              <dd>Lakshmi Complex, Old Gate, Sullia, Karnataka 574239</dd>
              <dt>Opening hours</dt>
              <dd>
                <Ph v={SITE.hours} l="OPENING HOURS" />
              </dd>
              <dt>Social</dt>
              <dd>
                <Link v={s.instagram} l="Instagram" />
              </dd>
            </dl>
            <a className="btn gold" href={tel}>
              Call to order
            </a>
          </div>
        </section>
      </main>
      <a className="btn gold sticky" href={tel}>
        Call to order
      </a>
    </>
  );
}
