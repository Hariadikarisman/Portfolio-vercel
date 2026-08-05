import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./App.css";

const PROFILE = "/asset/portfolio-hari.png";
const RESUME =
  "https://drive.google.com/file/d/1IU3yDcPCc62y6H6d8PjvyAPvfwANmJPv/view?usp=sharing";
const EMAIL = "mailto:hariadikarisman16@gmail.com";
const LINKEDIN = "https://linkedin.com/in/hariadikarisman";

const FIGMA_NUSANTARA =
  "https://www.figma.com/design/5Uokt79ThVpaFECUORVJO8/Nusantara-%E2%80%94-Indonesia-Tourism?node-id=25-329&t=bxsjj9H1X5Zoli0p-0";

const MAISON =
  "https://www.figma.com/design/nSYJLo2SFmuf7pkSR9sNDK/Maison-Luxury-—-Atelier-Blanc?node-id=2-18&p=f&t=xHUb9Ul2fH95Sc43-0";

const PODTASKER = 
  "https://www.figma.com/design/yhhcfPqaMPHuyo2DyRHcCs/Podtasker?node-id=0-1&t=7LpSYvue8V55CDsm-1";

const TIME_TREE = 
  "https://www.figma.com/design/6LxcKl871foBzPJbtXFJ5F/Time-tree-redesign-app?node-id=1-69&p=f&t=lBSYzeVcQnFA1Vx8-0";

const DIZIMON = 
  "https://www.figma.com/design/mASwPflelno2Kn0lng1Eld/DIZIMON-%E2%80%94-Homepage-Design?node-id=89-949&t=MniyaVeHgdMkgnRS-1";

const FINANCE = 
  "https://www.figma.com/design/Uf4Cs9TRxgR0xdWEVW8HGU/Reel-Unlimited---Fintech-Startup-Landing-Page?node-id=0-1&t=U11gp6ZbqbeAYS6G-1";

const PRODUCT_APP = 
  "https://dribbble.com/shots/21294279-Wallet-finance-mobile-App";

const WEB3 =
  "https://www.figma.com/design/9KTd5SQVwhhsAuTvp5Lzzj/Web3-crypto?node-id=0-1&t=sa6aJUQn05DTLrvz-1";

const ECOMMERCE = 
  "https://dribbble.com/shots/27057443-Global-ecommerce-and-technology-landing-page";

const SARALAM = 
  "https://dribbble.com/shots/24512226-Redesign-website-saralam-ai";

const COPY = 
  "https://www.figma.com/design/eF2bv5uhtanEltuIxbgtRj/Untitled?node-id=0-1&t=hLo36Mt3Qsxa1xA4-1";

const INTERIOR = 
  "https://www.figma.com/design/ykxSeu9cL5HNgm6CmbPDkw/NORTHLINE-%E2%80%94-Interior-Design-Studio?node-id=2-4&t=u8XlqWaCKCwn5dST-1";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Selected", href: "#selected" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const FEATURED = [
  {
    title: "An intuitive podcast",
    image: "/asset/podcater.png",
    href: PODTASKER,
  },
  {
    title: "Saralam AI",
    image: "/asset/saralam.webp",
    href: SARALAM,
  },
  {
    title: "Foinance solution & web3",
    image: "/asset/finance solution web3.webp",
    href: WEB3,
  },
  {
    title: "Agency digital product",
    image: "/asset/dizimon.png",
    href: DIZIMON,
  },
  {
    title: "Finance product app",
    image: "/asset/finance app.webp",
    href: PRODUCT_APP,
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "Interior design agency",
    description:
      "Transform your space with thoughtful interior design that blends functionality, timeless aesthetics, and personalized details to create beautiful spaces that feel truly yours.",
    image: "/asset/8.png",
    tags: ["Agency", "Interior", "Design"],
    figma: INTERIOR,
  },
  {
    id: "02",
    title: "Copytide",
    description:
      "Helping digital agencies deliver powerful, conversion-focused copy that strengthens brands and drives measurable results.",
    image: "/asset/featured-crypto-finance.png",
    tags: ["Landing page", "Agency", "Conversion"],
    figma: COPY,
  },
  {
    id: "03",
    title: "Time tree app",
    description:
      "A smart scheduling platform that helps you organize events, collaborate with teams, and stay ahead of every commitment.",
    image: "/asset/featured-product-visual.png",
    tags: ["Mobile", "Productivity", "SaaS"],
    figma: TIME_TREE,
  },
  {
    id: "04",
    title: " Maison luxury design",
    // badge: "New design",
    description:
      "Curating timeless luxury from the world's most prestigious brands. A destination for authentic luxury and refined living.",
    image: "/asset/maison lux.png",
    tags: ["Luxury", "Web", "Brand"],
    figma: MAISON,
  },
  {
    id: "05",
    title: "Finance & invest",
    description:
      "Manage your finances and grow your investments with powerful tools designed for smarter financial decisions.",
    image: "/asset/featured-crypto-card.png",
    tags: ["Fintech", "Landing page"],
    figma: FINANCE,
  },
  {
    id: "06",
    title: "Wonderful Indonesia Destinations",
    description:
      "Discover the beauty of Indonesia and explore unforgettable destinations, hidden gems, rich cultures, and breathtaking experiences across the archipelago.",
    image: "/asset/nusantara.png",
    tags: ["Destination", "Indonesia"],
    figma: FIGMA_NUSANTARA,
  },
];

function FigmaIcon() {
  return (
    <svg
      className="figma-icon"
      viewBox="0 0 38 57"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#1ABCFE"
        d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z"
      />
      <path
        fill="#0ACF83"
        d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5A9.5 9.5 0 1 1 0 47.5Z"
      />
      <path
        fill="#FF7262"
        d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z"
      />
      <path
        fill="#F24E1E"
        d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
      />
      <path
        fill="#A259FF"
        d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
      />
    </svg>
  );
}

const TOOLS = [
  { name: "Figma", role: "Design tool" },
  { name: "Framer", role: "Website builder" },
  { name: "Chat GPT", role: "Brainstorming and ideation" },
  { name: "Cursor", role: "No code developer" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | sent | error
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (formStatus === "sending") return;

    setFormStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Failed to send");

      setFormStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <div className="page">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <div className="container nav__inner">
          <a className="nav__brand" href="#top">
            <img src={PROFILE} alt="" className="nav__avatar" />
            <span>
              <strong>Hariadi Karisman</strong>
              <small>UI UX · Figma · Framer</small>
            </span>
          </a>
          <nav className="nav__links" aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="nav__status" href="#contact">
            <i /> Available for work
          </a>
          <button
            className={`nav__burger ${menuOpen ? "is-open" : ""}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Available for work
          </a>
        </div>
      )}

      <main id="top">
        <section className="hero">
          <div className="container hero__grid">
            <motion.div
              className="hero__copy"
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.p className="eyebrow" variants={fadeUp}>
                UI / UX Designer · Indonesia
              </motion.p>
              <motion.h1 className="hero__title" variants={fadeUp}>
                Hariadi
                <span className="hero__serif"> Karisman</span>
              </motion.h1>
              <motion.p className="hero__lede" variants={fadeUp}>
                UI & Web Designer — I design interfaces in Figma and build
                them into working products.
              </motion.p>
              <motion.p className="hero__subtext" variants={fadeUp}>
                4 years designing fintech, crypto, and SaaS products for a
                Singapore-based team. Figma · Framer · AI-assisted development
              </motion.p>
              <motion.p className="hero__meta" variants={fadeUp}>
                Available for remote work · UTC+7 ·{" "}
                <a href={EMAIL}>Email</a>
                {" · "}
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                {" · "}
                <a href={RESUME} target="_blank" rel="noreferrer">
                  Download CV
                </a>
              </motion.p>
            </motion.div>

            <motion.aside
              className="hero__portrait"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="portrait">
                <img
                  src={PROFILE}
                  alt="Portrait of Hariadi Karisman, UI and web designer"
                />
                <div className="portrait__chip portrait__chip--a">4+ years</div>
                <div className="portrait__chip portrait__chip--b">Figma + Framer + No code developer + Cursor</div>
              </div>
            </motion.aside>
          </div>

          <div className="hero__marquee" aria-hidden>
            <div className="marquee__track">
              {[
                "Website design",
                "Mobile apps",
                "SaaS UI",
                "Design systems",
                "AI product visuals",
                "Framer builds",
              ]
                .concat([
                  "Website design",
                  "Mobile apps",
                  "SaaS UI",
                  "Design systems",
                  "AI product visuals",
                  "Framer builds",
                ])
                .map((item, i) => (
                  <span key={`${item}-${i}`}>
                    {item}
                    <em>/</em>
                  </span>
                ))}
            </div>
          </div>
        </section>

        <section className="featured" id="work">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Featured visuals</p>
              <h2>
                My exploration
                <em> what i designed</em>
              </h2>
            </div>
          </div>
          <div
            className={`featured__marquee${FEATURED.length > 4 ? " featured__marquee--scroll" : ""}`}
          >
            <div
              className={`featured__track${FEATURED.length > 4 ? "" : " featured__track--grid"}`}
            >
              {FEATURED.map((item, i) => (
                <motion.a
                  key={item.title}
                  className="featured__card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.06, duration: 0.55 }}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — interface design preview`}
                    loading="lazy"
                  />
                  <p>{item.title}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="selected" id="selected">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Selected work</p>
              <h2>
                Landing pages, SaaS, and mobile interfaces.
                <em> Design with love</em>
              </h2>
            </div>

            <div className="selected__list">
              {PROJECTS.map((project, index) => (
                <motion.article
                  key={project.id}
                  className={`case ${index % 2 ? "case--flip" : ""}`}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="case__text">
                    <div className="case__meta">
                      <span>{project.id}</span>
                      {project.badge && <em>{project.badge}</em>}
                    </div>
                    <h3>{project.title}</h3>
                    <p className="case__subtitle">Self-initiated project</p>
                    <p>{project.description}</p>
                    <ul>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {project.figma && (
                      <a
                        className="case__figma"
                        href={project.figma}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FigmaIcon />
                        Open Figma file
                      </a>
                    )}
                  </div>
                  <div className="case__media">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.tags.join(", ")} design preview`}
                      loading="lazy"
                    />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container about__grid">
            <div>
              <p className="eyebrow">About</p>
              <h2>
                Systems, interfaces, and
                <em> AI product craft</em>
              </h2>
              <p>
              I'm a UI and web designer based in Indonesia, working remotely with international teams for the past four years.
              </p>
              <p>
              Most of that time was spent on fintech and crypto products — web apps, mobile apps, dashboards, and exchange interfaces — where I was responsible for turning briefs into interfaces that were consistent, buildable, and clear under dense information.
              </p>
              <p>
              I design in Figma and bring the work to life as working prototypes using AI-assisted development, so what I hand off has already been proven to build. I also work in Framer for sites that need to ship fast, and produce AI-generated product visuals for e-commerce and marketing.
              </p>
              <p>
                I care most about hierarchy, spacing, and restraint — the parts of interface design that decide whether something feels effortless or exhausting.
              </p>
              <p>
                Currently open to remote roles and freelance projects.
              </p>
            </div>
            <div className="about__tools">
              {TOOLS.map((tool) => (
                <div key={tool.name} className="tool">
                  <strong>{tool.name}</strong>
                  <span>{tool.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact__grid">
            <motion.div
              className="contact__copy"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
            >
              <p className="eyebrow">Contact</p>
              <div className="contact__status" aria-label="Availability">
                <i aria-hidden="true" />
                <span>Available now</span>
              </div>
              <h2>
                Open to
                <em> remote work</em>
              </h2>
              <p>
                I’m currently available for remote roles and freelance projects
                — UI design, web design, and Framer builds. Based in Indonesia
                (UTC+7), with four years of remote collaboration across
                Asia-Pacific.
              </p>
              <p className="contact__meta">
                <a href={EMAIL}>Email</a>
                <span aria-hidden="true">·</span>
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a href={RESUME} target="_blank" rel="noreferrer">
                  Download CV
                </a>
              </p>
            </motion.div>

            <motion.form
              className="contact__form"
              onSubmit={handleContactSubmit}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              <label className="contact__field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </label>
              <label className="contact__field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </label>
              <label className="contact__field">
                <span>Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                />
              </label>

              <button
                className="btn btn--accent"
                type="submit"
                disabled={formStatus === "sending"}
              >
                {formStatus === "sending"
                  ? "Sending..."
                  : formStatus === "sent"
                    ? "Message sent"
                    : "Send message"}
              </button>

              {formStatus === "sent" && (
                <p className="contact__note contact__note--ok">
                  Thanks — I’ll get back to you soon.
                </p>
              )}
              {formStatus === "error" && (
                <p className="contact__note contact__note--err">
                  Couldn’t send right now. Make sure Resend is configured, or
                  email me directly at hariadikarisman16@gmail.com
                </p>
              )}
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} Hariadi Karisman</p>
          <p>UI UX Designer · Figma · Framer</p>
        </div>
      </footer>
    </div>
  );
}
