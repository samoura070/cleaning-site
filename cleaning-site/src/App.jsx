import { useState, useRef, useEffect } from "react";

/*
 * Samira Cleaning — commercial cleaning marketing site
 * ----------------------------------------------------
 * Single-file React component. Palette: deep blue, white, gold.
 * Aimed at everyone — homes, cars and businesses of any size.
 *
 * IMPORTANT — the before/after gallery uses PLACEHOLDER slots on purpose.
 * Drop your OWN real job photos into the `beforeAfter` array below (replace the
 * `before`/`after` image URLs with paths to your photos). Using your real
 * results is what wins big contracts and keeps the advertising honest.
 */

// ---- Edit your details here -------------------------------------------------
const BUSINESS = {
  name: "Samira",
  suffix: "Cleaning Co.",
  tagline: "We clean everything — and we clean it properly.",
  phone: "07440 357642",
  email: "hello@samiracleaning.co.uk",
  area: "Leicester & the East Midlands",
};

const OFFER = {
  headline: "20% off your first clean",
  sub: "New customers · book this month",
};

// Replace these with your OWN before/after photos when you have them.
// Leave src empty ("") to show a labelled placeholder slot.
const beforeAfter = [
  { label: "Living room carpet — deep clean", before: "", after: "" },
  { label: "Car interior — full valet", before: "", after: "" },
  { label: "Kitchen — top to bottom", before: "", after: "" },
];

const services = [
  {
    title: "Carpets & upholstery",
    body: "Deep extraction cleaning that lifts ground-in dirt, stains and odours from carpets, sofas and chairs.",
  },
  {
    title: "Whole-home cleans",
    body: "Top-to-bottom cleans for the whole house — regular, one-off, or end-of-tenancy, done to a checklist so nothing gets missed.",
  },
  {
    title: "Car interiors",
    body: "Full interior valeting — seats, carpets, trim and glass left fresh and spotless.",
  },
  {
    title: "Kitchens & bathrooms",
    body: "The rooms that need it most, deep-cleaned and sanitised until they sparkle.",
  },
  {
    title: "Businesses, big & small",
    body: "Offices, gyms, shops and larger sites. Scheduled or one-off, and out of hours when it suits you.",
  },
  {
    title: "After-build & move-in cleans",
    body: "Getting a new or empty space ready to live in, let, or open.",
  },
];

// ---- Before/After slider component -----------------------------------------
function BeforeAfter({ label, before, after }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  function setFromClientX(clientX) {
    const rect = ref.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }

  useEffect(() => {
    function onMove(e) {
      if (!dragging.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setFromClientX(x);
    }
    function onUp() {
      dragging.current = false;
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const hasImages = before && after;

  return (
    <div className="ba-card">
      <div
        className="ba-frame"
        ref={ref}
        onMouseDown={(e) => {
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
        onTouchStart={(e) => {
          dragging.current = true;
          setFromClientX(e.touches[0].clientX);
        }}
      >
        {hasImages ? (
          <>
            <img className="ba-img" src={after} alt={`${label} after`} />
            <div className="ba-clip" style={{ width: `${pos}%` }}>
              <img className="ba-img" src={before} alt={`${label} before`} />
            </div>
          </>
        ) : (
          <>
            <div className="ba-placeholder ba-after">
              <span className="ba-tag">AFTER</span>
              <span className="ba-hint">Drop your photo here</span>
            </div>
            <div className="ba-clip" style={{ width: `${pos}%` }}>
              <div className="ba-placeholder ba-before">
                <span className="ba-tag">BEFORE</span>
                <span className="ba-hint">Drop your photo here</span>
              </div>
            </div>
          </>
        )}

        <div className="ba-divider" style={{ left: `${pos}%` }}>
          <div className="ba-handle">
            <span>‹</span>
            <span>›</span>
          </div>
        </div>
      </div>
      <p className="ba-label">{label}</p>
    </div>
  );
}

// ---- Quote form -------------------------------------------------------------
function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "Whole home",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend yet — this just confirms on screen. Wiring it to an email
    // service or API is a sensible next step (see notes in the README).
    if (!form.name || !form.email) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="quote-done">
        <h3>Thanks, {form.name.split(" ")[0]} — request received.</h3>
        <p>
          We&rsquo;ll be in touch within one working day with your quote. For
          anything urgent, call {BUSINESS.phone}.
        </p>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="q-row">
        <label>
          Your name
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Jane Smith"
          />
        </label>
        <label>
          Company <span style={{ fontWeight: 400, color: "#8a96ad" }}>(optional)</span>
          <input
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="If it's for a business"
          />
        </label>
      </div>
      <div className="q-row">
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
          />
        </label>
        <label>
          Phone
          <input
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="Optional"
          />
        </label>
      </div>
      <label>
        What needs cleaning?
        <select
          value={form.type}
          onChange={(e) => update("type", e.target.value)}
        >
          <option>Whole home</option>
          <option>Carpets & upholstery</option>
          <option>Car interior</option>
          <option>Kitchen / bathroom</option>
          <option>Business premises</option>
          <option>After-build / move-in clean</option>
        </select>
      </label>
      <label>
        Details
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Size of the space, location, how often, any deadlines…"
        />
      </label>
      <button type="submit" className="btn btn-gold">
        Get my quote
      </button>
    </form>
  );
}

// ---- Page -------------------------------------------------------------------
export default function App() {
  return (
    <div className="site">
      <style>{css}</style>

      {/* Offer banner */}
      <div className="offer-bar">
        <strong>{OFFER.headline}</strong>
        <span>{OFFER.sub}</span>
        <a href="#quote" className="offer-link">
          Claim it →
        </a>
      </div>

      {/* Nav */}
      <header className="nav">
        <div className="brand">
          <span className="brand-name">{BUSINESS.name}</span>
          <span className="brand-suffix">{BUSINESS.suffix}</span>
        </div>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#work">Our work</a>
          <a href="#why">Why us</a>
          <a href="#quote" className="btn btn-outline">
            Get a quote
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Homes, cars & businesses · {BUSINESS.area}</p>
          <h1>{BUSINESS.tagline}</h1>
          <p className="hero-sub">
            Carpets, cars, kitchens, whole homes and business premises — careful,
            detailed cleaning with a finish you&rsquo;ll actually notice. One call
            and it&rsquo;s sorted.
          </p>
          <div className="hero-cta">
            <a href="#quote" className="btn btn-gold">
              Get a free quote
            </a>
            <a href="#work" className="btn btn-ghost">
              See the results
            </a>
          </div>
          <div className="hero-trust">
            <div>
              <strong>Evenings & weekends</strong>
              <span>to suit you</span>
            </div>
            <div>
              <strong>Fully insured</strong>
              <span>for peace of mind</span>
            </div>
            <div>
              <strong>Free quotes</strong>
              <span>no obligation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section">
        <div className="section-head">
          <p className="eyebrow gold">What we clean</p>
          <h2>If it needs cleaning, we clean it</h2>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Work / before-after */}
      <section id="work" className="section section-alt">
        <div className="section-head">
          <p className="eyebrow gold">Our work</p>
          <h2>Before &amp; after</h2>
          <p className="section-lead">
            Drag the slider to see the difference. These slots are ready for our
            real job photos.
          </p>
        </div>
        <div className="ba-grid">
          {beforeAfter.map((item) => (
            <BeforeAfter key={item.label} {...item} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="section">
        <div className="why-wrap">
          <div className="section-head left">
            <p className="eyebrow gold">Why choose us</p>
            <h2>Careful work, every single time</h2>
          </div>
          <ul className="why-list">
            <li>
              <strong>We show up on time.</strong> When we say we&rsquo;ll be
              there, we&rsquo;re there — no messing you about.
            </li>
            <li>
              <strong>You deal with us directly.</strong> No call centres. One
              friendly point of contact who sorts everything.
            </li>
            <li>
              <strong>Finished to a checklist.</strong> Every job is done to a
              standard, so the result is consistent and nothing gets missed.
            </li>
            <li>
              <strong>Around your schedule.</strong> Evenings and weekends too,
              so we fit in without disrupting your day.
            </li>
          </ul>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="section section-dark">
        <div className="quote-wrap">
          <div className="quote-copy">
            <p className="eyebrow gold">Get started</p>
            <h2>Tell us what needs cleaning</h2>
            <p>
              Send a few details and we&rsquo;ll come back with a clear,
              no-obligation quote — usually within one working day. Mention the
              offer and your first clean is 20% off.
            </p>
            <div className="quote-contact">
              <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </div>
          </div>
          <div className="quote-card">
            <QuoteForm />
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>
          {BUSINESS.name} {BUSINESS.suffix}
        </span>
        <span>{BUSINESS.area}</span>
        <span>
          {BUSINESS.phone} · {BUSINESS.email}
        </span>
      </footer>
    </div>
  );
}

// ---- Styles -----------------------------------------------------------------
const css = `
:root{
  --blue:#0d2a5c;
  --blue-deep:#081c40;
  --blue-bright:#1e4fa3;
  --gold:#caa24a;
  --gold-soft:#e2c98a;
  --paper:#ffffff;
  --mist:#f3f6fb;
  --ink:#10182b;
  --muted:#5d6b85;
  --line:#e3e9f2;
}
*{box-sizing:border-box;}
.site{
  font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  color:var(--ink); background:var(--paper); line-height:1.55;
}
h1,h2,h3{font-family:'Georgia','Times New Roman',serif; font-weight:600; letter-spacing:-0.01em; margin:0;}
a{color:inherit; text-decoration:none;}
.eyebrow{font-size:.72rem; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); font-weight:700; margin:0 0 14px;}
.eyebrow.gold{color:var(--gold);}

.btn{display:inline-block; padding:13px 24px; border-radius:6px; font-weight:600; font-size:.95rem; cursor:pointer; border:none; transition:transform .15s ease, box-shadow .15s ease, background .15s ease; font-family:inherit;}
.btn:hover{transform:translateY(-2px);}
.btn-gold{background:linear-gradient(135deg,var(--gold),var(--gold-soft)); color:var(--blue-deep); box-shadow:0 8px 24px rgba(202,162,74,.35);}
.btn-outline{background:transparent; border:1.5px solid var(--blue); color:var(--blue); padding:9px 18px;}
.btn-ghost{background:rgba(255,255,255,.12); color:#fff; border:1.5px solid rgba(255,255,255,.4);}

/* Offer bar */
.offer-bar{background:var(--blue-deep); color:#fff; display:flex; gap:16px; align-items:center; justify-content:center; flex-wrap:wrap; padding:10px 18px; font-size:.9rem;}
.offer-bar strong{color:var(--gold-soft);}
.offer-bar span{color:#c7d3ea;}
.offer-link{color:#fff; font-weight:600; border-bottom:1px solid var(--gold);}

/* Nav */
.nav{display:flex; align-items:center; justify-content:space-between; padding:20px 6vw; position:sticky; top:0; background:rgba(255,255,255,.92); backdrop-filter:blur(8px); z-index:20; border-bottom:1px solid var(--line);}
.brand-name{font-family:'Georgia',serif; font-size:1.5rem; font-weight:700; color:var(--blue);}
.brand-suffix{font-size:1.5rem; color:var(--gold); margin-left:6px; font-family:'Georgia',serif;}
.nav-links{display:flex; align-items:center; gap:28px; font-size:.95rem; font-weight:500;}
.nav-links a:not(.btn):hover{color:var(--blue-bright);}

/* Hero */
.hero{background:radial-gradient(1200px 500px at 70% -10%, rgba(30,79,163,.18), transparent), linear-gradient(160deg,var(--blue) 0%, var(--blue-deep) 100%); color:#fff; padding:90px 6vw 100px;}
.hero-inner{max-width:760px;}
.hero h1{font-size:clamp(2.2rem,5vw,3.6rem); line-height:1.08; margin-bottom:22px;}
.hero .eyebrow{color:var(--gold-soft);}
.hero-sub{font-size:1.15rem; color:#cdd9ef; max-width:620px; margin:0 0 32px;}
.hero-cta{display:flex; gap:14px; flex-wrap:wrap; margin-bottom:48px;}
.hero-trust{display:flex; gap:40px; flex-wrap:wrap; border-top:1px solid rgba(255,255,255,.18); padding-top:26px;}
.hero-trust strong{display:block; color:var(--gold-soft); font-size:1.05rem;}
.hero-trust span{color:#aebdd9; font-size:.85rem;}

/* Sections */
.section{padding:80px 6vw;}
.section-alt{background:var(--mist);}
.section-dark{background:linear-gradient(160deg,var(--blue) 0%, var(--blue-deep) 100%); color:#fff;}
.section-head{max-width:640px; margin:0 auto 48px; text-align:center;}
.section-head.left{text-align:left; margin-left:0;}
.section-head h2{font-size:clamp(1.7rem,3.5vw,2.5rem);}
.section-lead{color:var(--muted); margin-top:14px;}
.section-dark .section-lead{color:#c7d3ea;}

/* Services */
.service-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:20px; max-width:1100px; margin:0 auto;}
.service-card{background:#fff; border:1px solid var(--line); border-radius:12px; padding:28px; transition:border-color .2s, box-shadow .2s, transform .2s;}
.service-card:hover{border-color:var(--gold); box-shadow:0 14px 34px rgba(13,42,92,.08); transform:translateY(-3px);}
.service-card h3{font-size:1.2rem; margin-bottom:10px; color:var(--blue);}
.service-card p{color:var(--muted); font-size:.95rem; margin:0;}

/* Before/After */
.ba-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:24px; max-width:1100px; margin:0 auto;}
.ba-card{background:#fff; border-radius:12px; overflow:hidden; border:1px solid var(--line); box-shadow:0 10px 30px rgba(13,42,92,.06);}
.ba-frame{position:relative; aspect-ratio:4/3; overflow:hidden; cursor:ew-resize; user-select:none; background:#0d2a5c;}
.ba-img{position:absolute; inset:0; width:100%; height:100%; object-fit:cover;}
.ba-clip{position:absolute; inset:0; overflow:hidden;}
.ba-placeholder{position:absolute; inset:0; width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;}
.ba-after{background:repeating-linear-gradient(45deg,#11305f,#11305f 14px,#0d2a5c 14px,#0d2a5c 28px);}
.ba-before{background:repeating-linear-gradient(45deg,#39465f,#39465f 14px,#2f3c54 14px,#2f3c54 28px);}
.ba-clip .ba-placeholder{border-right:0;}
.ba-tag{color:var(--gold-soft); font-weight:700; letter-spacing:.15em; font-size:.8rem;}
.ba-hint{color:#9fb0cf; font-size:.78rem;}
.ba-divider{position:absolute; top:0; bottom:0; width:3px; background:var(--gold); transform:translateX(-50%);}
.ba-handle{position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:38px; height:38px; border-radius:50%; background:var(--gold); color:var(--blue-deep); display:flex; align-items:center; justify-content:center; gap:2px; font-weight:700; box-shadow:0 4px 12px rgba(0,0,0,.3);}
.ba-label{text-align:center; padding:14px; font-weight:600; color:var(--blue); margin:0;}

/* Why */
.why-wrap{max-width:1000px; margin:0 auto; display:grid; grid-template-columns:1fr 1.2fr; gap:48px; align-items:start;}
.why-list{list-style:none; padding:0; margin:0; display:grid; gap:20px;}
.why-list li{padding-left:30px; position:relative; color:var(--muted);}
.why-list li::before{content:"✓"; position:absolute; left:0; top:0; color:var(--gold); font-weight:700;}
.why-list strong{color:var(--ink); display:block;}

/* Quote */
.quote-wrap{max-width:1050px; margin:0 auto; display:grid; grid-template-columns:1fr 1.1fr; gap:48px; align-items:center;}
.quote-copy h2{font-size:2rem; margin-bottom:16px;}
.quote-copy p{color:#cdd9ef;}
.quote-contact{display:flex; flex-direction:column; gap:6px; margin-top:22px;}
.quote-contact a{color:var(--gold-soft); font-weight:600;}
.quote-card{background:#fff; border-radius:16px; padding:30px; box-shadow:0 24px 60px rgba(0,0,0,.3);}
.quote-form{display:grid; gap:16px;}
.q-row{display:grid; grid-template-columns:1fr 1fr; gap:16px;}
.quote-form label{display:flex; flex-direction:column; gap:6px; font-size:.85rem; font-weight:600; color:var(--ink);}
.quote-form input,.quote-form select,.quote-form textarea{padding:11px 13px; border:1px solid var(--line); border-radius:8px; font-size:.95rem; font-family:inherit; color:var(--ink);}
.quote-form input:focus,.quote-form select:focus,.quote-form textarea:focus{outline:none; border-color:var(--blue-bright); box-shadow:0 0 0 3px rgba(30,79,163,.12);}
.quote-form .btn{margin-top:4px;}
.quote-done{background:#fff; border-radius:16px; padding:40px; text-align:center; color:var(--ink); box-shadow:0 24px 60px rgba(0,0,0,.3);}
.quote-done h3{color:var(--blue); font-size:1.4rem; margin-bottom:10px;}
.quote-done p{color:var(--muted);}

/* Footer */
.footer{background:var(--blue-deep); color:#aebdd9; display:flex; gap:20px; flex-wrap:wrap; justify-content:center; padding:30px 6vw; font-size:.88rem; text-align:center;}

@media(max-width:760px){
  .nav-links{gap:14px;}
  .nav-links a:not(.btn){display:none;}
  .why-wrap,.quote-wrap{grid-template-columns:1fr;}
  .q-row{grid-template-columns:1fr;}
  .hero-trust{gap:24px;}
}
`;
