import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./App.css";

const PROFILE = "/asset/portfolio-hari.png";
const RESUME =
  "https://drive.google.com/file/d/1IU3yDcPCc62y6H6d8PjvyAPvfwANmJPv/view?usp=sharing";
const EMAIL = "mailto:hariadikarisman16@gmail.com";
const QUOTE_MAIL =
  "mailto:hariadikarisman16@gmail.com?subject=" +
  encodeURIComponent("Project quote request — Landing page / UI design") +
  "&body=" +
  encodeURIComponent(
    "Hi Hariadi,\n\nI'd like a quote for a project.\n\nProject type:\nGoal / timeline:\nBudget range (optional):\n\nThanks!"
  );
const LINKEDIN = "https://linkedin.com/in/hariadikarisman";

const FIGMA_NUSANTARA =
  "https://www.figma.com/design/5Uokt79ThVpaFECUORVJO8/Nusantara-%E2%80%94-Indonesia-Tourism?node-id=25-329&t=bxsjj9H1X5Zoli0p-0";

const MAISON =
  "https://www.figma.com/design/nSYJLo2SFmuf7pkSR9sNDK/Maison-Luxury-—-Atelier-Blanc?node-id=2-18&p=f&t=xHUb9Ul2fH95Sc43-0";

const PODTASKER = 
  "https://www.figma.com/design/yhhcfPqaMPHuyo2DyRHcCs/Podtasker?node-id=0-1&t=7LpSYvue8V55CDsm-1";

const TIME_TREE = 
  "https://www.figma.com/design/6LxcKl871foBzPJbtXFJ5F/Time-tree-redesign-app?node-id=1-69&p=f&t=lBSYzeVcQnFA1Vx8-0";

const COMONCENTZ = 
  "https://www.figma.com/design/PxcpZejRh8o0MVjpbSokmV/comoncentz?node-id=0-1&t=t5A1h1gKriQ3hs2v-1";

// TODO: replace with Dizimon dashboard Figma URL
const DIZIMON_DASHBOARD = 
  "https://www.figma.com/design/p5aZbXRMR4ynYPvpz5oxhU/Dashboard-dizimon?node-id=0-1&t=73uyZgtKDOldyr7C-1";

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
  "https://www.figma.com/design/eF2bv5uhtanEltuIxbgtRj/Digital-agency?node-id=0-1&t=F3wvaOr2JLwroZoD-1";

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
    title: "Stablecoin web landing page",
    image: "/asset/stable.png",
    href: COMONCENTZ,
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
    title: "Dizimon dashboard",
    subtitle: "Product dashboard design",
    description:
      "A clean operations dashboard for Dizimon — overview metrics, activity trends, and team workflows in one focused workspace. Designed for clarity at a glance and fast daily use.",
    image: "/asset/dizimon-dashboard.svg",
    // Replace with your final screenshot: "/asset/dizimon-dashboard.png"
    tags: ["Dashboard", "SaaS", "Product UI"],
    badge: "Dashboard",
    variant: "dashboard",
    figma: DIZIMON_DASHBOARD,
    site: "https://dizi-dashboard.vercel.app/", // TODO: add live site URL
  },
  {
    id: "02",
    title: "Interior design agency",
    description:
      "Transform your space with thoughtful interior design that blends functionality, timeless aesthetics, and personalized details to create beautiful spaces that feel truly yours.",
    image: "/asset/8.png",
    tags: ["Agency", "Interior", "Design"],
    figma: INTERIOR,
    site: "https://northline-id.vercel.app/", // TODO: add live site URL
  },
  {
    id: "03",
    title: "Copytide",
    description:
      "Helping digital agencies deliver powerful, conversion-focused copy that strengthens brands and drives measurable results.",
    image: "/asset/featured-crypto-finance.png",
    tags: ["Landing page", "Agency", "Conversion"],
    figma: COPY,
    site: "", // TODO: add live site URL
  },
  {
    id: "04",
    title: "Time tree app",
    description:
      "A smart scheduling platform that helps you organize events, collaborate with teams, and stay ahead of every commitment.",
    image: "/asset/featured-product-visual.png",
    tags: ["Mobile", "Productivity", "SaaS"],
    figma: TIME_TREE,
    site: "https://time-tree-app.vercel.app/", // TODO: add live site URL
  },
  {
    id: "05",
    title: " Maison luxury design",
    // badge: "New design",
    description:
      "Curating timeless luxury from the world's most prestigious brands. A destination for authentic luxury and refined living.",
    image: "/asset/maison lux.png",
    tags: ["Luxury", "Web", "Brand"],
    figma: MAISON,
    site: "https://luxury-maison.vercel.app/", // TODO: add live site URL
  },
  {
    id: "06",
    title: "Finance & invest",
    description:
      "Manage your finances and grow your investments with powerful tools designed for smarter financial decisions.",
    image: "/asset/featured-crypto-card.png",
    tags: ["Fintech", "Landing page"],
    figma: FINANCE,
    site: "", // TODO: add live site URL
  },
  {
    id: "07",
    title: "Wonderful Indonesia Destinations",
    description:
      "Discover the beauty of Indonesia and explore unforgettable destinations, hidden gems, rich cultures, and breathtaking experiences across the archipelago.",
    image: "/asset/nusantara.png",
    tags: ["Destination", "Indonesia"],
    figma: FIGMA_NUSANTARA,
    site: "https://nusantara-indo.vercel.app/", // TODO: add live site URL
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

function ExternalLinkIcon() {
  return (
    <svg
      className="link-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

// function DribbbleIcon() {
//   return (
//     <svg
//       className="dribbble-icon"
//       viewBox="0 0 24 24"
//       aria-hidden="true"
//       focusable="false"
//     >
//       <circle cx="12" cy="12" r="10" fill="currentColor" />
//       <path
//         d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-11.02 1.98-4.39 2.8-6.41 5.27-7.43 6.96"
//         fill="none"
//         stroke="#fff"
//         strokeWidth="1.4"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// function BehanceIcon() {
//   return (
//     <svg
//       className="behance-icon"
//       viewBox="0 0 24 24"
//       aria-hidden="true"
//       focusable="false"
//       fill="currentColor"
//     >
//       <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
//     </svg>
//   );
// }

function DribbbleLogo({ size = 24 }) {
  return (
    <svg
      className="brand-logo brand-logo--dribbble"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#EA4C89"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
    </svg>
  );
}

function BehanceLogo({ size = 24 }) {
  return (
    <svg
      className="brand-logo brand-logo--behance"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#1769FF"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
    </svg>
  );
}

const TOOLS = [
  { name: "Figma", role: "Design tool" },
  { name: "Framer", role: "No code developer" },
  { name: "ChatGPT", role: "Brainstorming and ideation" },
  { name: "Cursor", role: "AI assisted designer & developer" },
  { name: "Claude", role: "AI assisted developer & designer" },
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
        <div className="container">
          <div className="nav__bar">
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
              </motion.p>
              <motion.div className="hero__actions" variants={fadeUp}>
                <a className="btn btn--primary" href={QUOTE_MAIL}>
                  Get a quote
                </a>
                <a
                  className="btn btn--ghost"
                  href={RESUME}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </a>
              </motion.div>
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
            <div className="featured__head">
              <div className="section-head">
                <p className="eyebrow">Featured visuals</p>
                <h2>
                  My exploration
                  <em> what i designed</em>
                </h2>
              </div>
              {/* <a
                className="featured__more"
                href="https://dribbble.com/hariadi16"
                target="_blank"
                rel="noreferrer"
              >
                <span>For more design</span>
                <DribbbleIcon />
              </a>
              <a
                className="featured__more"
                href="https://www.behance.net/hariadikarisman"
                target="_blank"
                rel="noreferrer"
              >
                <span>For more design</span>
                <BehanceIcon />
              </a> */}

              <a
  className="featured__more"
  href="https://dribbble.com/hariadi16"
  target="_blank"
  rel="noreferrer"
  aria-label="Dribbble portfolio"
>
  <span>For more design</span>
  <DribbbleLogo />
</a>
<a
  className="featured__more"
  href="https://www.behance.net/hariadikarisman"
  target="_blank"
  rel="noreferrer"
  aria-label="Behance portfolio"
>
  <span>For more design</span>
  <BehanceLogo />
</a>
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
              </h2>
            </div>

            <div className="selected__list">
              {PROJECTS.map((project, index) => {
                const isDashboard = project.variant === "dashboard";
                const flip = !isDashboard && index % 2 === 1;

                return (
                  <motion.article
                    key={project.id}
                    className={`case${flip ? " case--flip" : ""}${isDashboard ? " case--dashboard" : ""}`}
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
                      <p className="case__subtitle">
                        {project.subtitle || "Self-initiated project"}
                      </p>
                      <p>{project.description}</p>
                      <ul>
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <div className="case__actions">
                        <a
                          className={`case__btn case__btn--figma${project.figma ? "" : " is-pending"}`}
                          href={project.figma || "#"}
                          target={project.figma ? "_blank" : undefined}
                          rel={project.figma ? "noreferrer" : undefined}
                          aria-disabled={!project.figma}
                          onClick={(e) => {
                            if (!project.figma) e.preventDefault();
                          }}
                        >
                          <FigmaIcon />
                          {project.figma ? "Open Figma file" : "Add Figma link"}
                        </a>
                        <a
                          className={`case__btn case__btn--site${project.site ? "" : " is-pending"}`}
                          href={project.site || "#"}
                          target={project.site ? "_blank" : undefined}
                          rel={project.site ? "noreferrer" : undefined}
                          aria-disabled={!project.site}
                          onClick={(e) => {
                            if (!project.site) e.preventDefault();
                          }}
                        >
                          <ExternalLinkIcon />
                          {project.site ? "View site" : "Add site link"}
                        </a>
                      </div>
                    </div>
                    <div className="case__media">
                      {isDashboard ? (
                        <div className="case__browser">
                          <div className="case__browser-bar" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                            <em>dizimon.app/dashboard</em>
                          </div>
                          <img
                            src={project.image}
                            alt={`${project.title} — dashboard UI preview`}
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.tags.join(", ")} design preview`}
                          loading="lazy"
                        />
                      )}
                    </div>
                  </motion.article>
                );
              })}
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
