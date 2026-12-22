import { useState, useLayoutEffect } from "react";
import { Link, useLocation, Route, Routes } from "react-router-dom";
import { experience, images, skillGroups } from "./constant.jsx";
import { motion as Motion, MotionConfig } from "framer-motion";
import {
  FaArrowRight,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaYoutube,
} from "react-icons/fa";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import {
  FiExternalLink,
  FiArrowUpRight,
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiShoppingBag,
  FiBox,
  FiMail,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiSmartphone,
  FiLayers,
  FiLink,
  FiTool,
  FiTerminal,
} from "react-icons/fi";
import "./App.css";

const skillIcons = {
  "Frontend Development": FiMonitor,
  "Backend Development": FiServer,
  "Database Management": FiDatabase,
  "Mobile Application Development": FiSmartphone,
  "State Management": FiLayers,
  "Integrations & Services": FiLink,
  "Development Tools": FiTool,
};

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Services", to: "/#services" },
  { label: "Projects", to: "/work" },
  { label: "Contact", to: "/contact" },
];

const services = [
  {
    icon: FiMonitor,
    title: "Website Development",
    text: "I build responsive websites, online stores, and dashboards with React and TypeScript, so customers can browse and work on any screen.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile Application Development",
    text: "I build Android and iOS apps with React Native, integrate payments and notifications, and handle releases on both app stores.",
  },
  {
    icon: FiServer,
    title: "Backend Development",
    text: "I build REST APIs with Node.js and Express, design MySQL and MongoDB databases, and connect your app to third-party services.",
  },
];

const projects = [
  {
    title: "Eight Aim - All-in-One Business Platform",
    type: "Billing, HRM, CRM, Ecommerce",
    description:
      "A complete full-stack Web, Mobile, and Backend platform built independently with billing, HR management, CRM, and eCommerce modules.",
    tags: ["React.js", "React Native", "Node.js", "MySQL"],
    links: [{ label: "Project Details", href: "#" }],
    gradient: "project-sky",
  },
  {
    title: "Smart Mobiles - Service Centre Management",
    type: "Service Management System",
    description:
      "Full-stack billing and service management system for mobile service centres with service workflows, tracking, APIs, and frontend integration.",
    tags: ["Full Stack", "Billing", "REST API", "MySQL"],
    links: [{ label: "Project Details", href: "#" }],
    gradient: "project-aqua",
  },
  {
    title: "Sanjog & WingMAWO - Matchmaking Apps",
    type: "Matchmaking Platform",
    description:
      "React Native matchmaking apps with authentication, profile management, real-time interactions, subscriptions, FCM, Google Maps, and payments.",
    tags: ["React Native", "Redux Toolkit", "Firebase", "Payments"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.sanjog.app&hl=en_IN",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/sanjog-bound-by-destiny/id6529522362",
      },
    ],
    gradient: "project-lagoon",
  },
  {
    title: "Zinger ERP Application - Jewellery Billing Software",
    type: "Jewellery ERP",
    description:
      "Mobile frontend for jewellery ERP with billing, sales, customer management, eCommerce, Digi Gold, savings scheme, and business modules.",
    tags: ["React Native", "ERP", "API Integration", "Finance UI"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.eswar.puthiragoundanpalayam&hl=en_IN",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/eswar-jewellers/id6458532718",
      },
    ],
    gradient: "project-lagoon",
  },
  {
    title: "Jewelry Marketplace Application",
    type: "Buying and Selling Platform",
    description:
      "React Native jewellery marketplace where users can buy new products and sell old jewellery, with customer and management interfaces.",
    tags: ["React Native", "Marketplace", "Orders", "Dashboard"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.ri.app.jewelre&hl=en_IN",
      },
    ],
    gradient: "project-aqua",
  },
  {
    title: "En-Project - HRMS / Project Management System",
    type: "HRMS and PMS",
    description:
      "Mobile frontend for employee management, task tracking, bug reporting, timesheets, project workflows, and REST API data flow.",
    tags: ["React Native", "HRMS", "Tasks", "Timesheets"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/search?q=enProject&c=apps",
      },
    ],
    gradient: "project-sky",
  },
];

const timeline = [
  {
    year: "Feb 2026 - Present",
    title: "Software Developer, Clavis Tech Works, Salem",
    text: "Full Stack Web and Mobile developer independently handling React.js, React Native, Node.js, MySQL, project lifecycle, deployment, and client communication.",
  },
  {
    year: "Jul 2025 - Dec 2025",
    title: "Software Developer, W2S Solutions, Chennai",
    text: "Developed REST APIs with Node.js and Express.js, built responsive React.js interfaces, integrated MySQL services, and delivered production-ready features.",
  },
  {
    year: "Nov 2022 - Feb 2025",
    title: "React Native Developer, Rasi Infotech, Salem",
    text: "Developed cross-platform apps with React Native and React.js, integrated REST APIs, Firebase notifications, payment gateways, and maintained Play Store and App Store releases.",
  },
  {
    year: "Jun 2017 - May 2020",
    title: "B.Sc Computer Science",
    text: "Vysya College, Salem, Tamil Nadu.",
  },
  {
    year: "Jun 2016 - May 2017",
    title: "Higher Secondary Education - HSC",
    text: "The Little Flower Higher Secondary School, Salem, Tamil Nadu.",
  },
];

function App() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    const section = document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Header />
        <main key={pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

function Header() {
  const { pathname } = useLocation();
  const [section, setSection] = useState("/");
  const current = pathname === "/" ? section : pathname;

  useLayoutEffect(() => {
    if (pathname !== "/") return;
    const sections = [...document.querySelectorAll("main > [data-nav]")];
    let frame;
    function update() {
      frame = undefined;
      const marker = Math.max(100, window.innerHeight * 0.3);
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = atEnd
        ? sections.at(-1)
        : sections.findLast(
            (element) => element.getBoundingClientRect().top <= marker,
          );
      setSection(visible?.dataset.nav ?? "/");
    }
    function schedule() {
      frame ??= window.requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          closeMenu();
          event.currentTarget.querySelector(".menu-toggle").focus();
        }
      }}
    >
      <Link className="brand" to="/" onClick={closeMenu}>
        <img src={images.tinyProfile} alt="" width="44" height="44" />
        Ravindra Kumar M
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-controls="primary-nav"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <FaXmark /> : <FaBarsStaggered />}
      </button>

      <nav
        id="primary-nav"
        aria-label="Main"
        className={open ? "nav-links open" : "nav-links"}
      >
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            onClick={closeMenu}
            aria-current={
              current === item.to
                ? pathname === "/"
                  ? "location"
                  : "page"
                : undefined
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="header-cta" to="/contact">
        Hire Me <FaArrowRight aria-hidden="true" />
      </Link>


    </header>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeaturedWork />
      <ContactBanner />
    </>
  );
}

function Hero() {
  return (
    <section data-nav="/" className="hero-section section-pad">
      <div className="hero-copy">
        <Motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Hi, I’m <span aria-hidden="true">👋</span>
        </Motion.p>
        <Motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Ravindra Kumar M
        </Motion.h1>
        <Motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero-role">Full Stack Developer</span>I have{" "}
          <strong>{experience.years} years</strong> of experience building web
          apps, cross-platform mobile apps, and backend systems. I’ve delivered{" "}
          <strong>{experience.applications} applications</strong> for
          businesses.
        </Motion.p>
        <Motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link className="btn primary" to="/work">
            View Work <FaArrowRight />
          </Link>
          <Link className="btn ghost" to="/contact">
            Contact Me
          </Link>
        </Motion.div>
      </div>

      {images.hero && (
        <div className="hero-portrait">
          <div className="hero-crop">
            <img
              src={images.hero}
              alt="Ravindra Kumar M"
              fetchPriority="high"
            />
          </div>
          <span className="hero-sparkles" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}

function About() {
  const [active, setActive] = useState("skills");

  return (
    <section
      data-nav="/#about"
      className="about-section section-pad"
      id="about"
    >
      <Motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="eyebrow">Full Stack Developer</p>
        <h2>
          A little <span>about me</span>
        </h2>
      </Motion.div>

      <div className="about-grid">
        <Motion.div
          className="profile-panel"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <a
            className="skills-art"
            href={images.skills}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={images.skills}
              width="1672"
              height="941"
              alt="View the full-size technical skills illustration in a new tab"
            />
          </a>
          <div className="profile-stats">
            <span>
              <strong>{experience.years}</strong>Years of experience
            </span>
            <span>
              <strong>{experience.applications}</strong>Projects delivered
            </span>
          </div>
          <p>
            I work directly with clients to understand how their teams operate.
            Whether they’re tracking a repair or sending an invoice, I build web
            and mobile tools around the steps they take every day.
          </p>
          <p>
            I build the screens in React and React Native, connect them to
            Node.js APIs, and design the databases behind them. I also manage
            releases on Google Play and the Apple App Store and troubleshoot
            issues after launch.
          </p>
        </Motion.div>

        <Motion.div
          className="details-panel"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.05 }}
        >
          <div className="tabs">
            {["skills", "experience", "education"].map((tab) => (
              <button
                aria-pressed={active === tab}
                className={active === tab ? "active" : ""}
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
              >
                {active === tab && (
                  <Motion.span
                    className="tab-highlight"
                    layoutId="about-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {tab}
              </button>
            ))}
          </div>

          {active === "skills" && (
            <div className="skill-groups">
              {Object.entries(skillGroups).map(([category, skills], index) => {
                const Icon = skillIcons[category] ?? FiTerminal;
                return (
                  <Motion.section
                    key={category}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: (index % 2) * 0.09 }}
                  >
                    <h3>
                      <Icon aria-hidden="true" />
                      {category}
                    </h3>
                    <div className="skill-cloud">
                      {skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </Motion.section>
                );
              })}
            </div>
          )}

          {active === "experience" && (
            <div className="timeline-list">
              {timeline.slice(0, 3).map((item) => (
                <TimelineItem key={item.title} item={item} />
              ))}
            </div>
          )}

          {active === "education" && (
            <div key="education" className="timeline-list">
              {timeline.slice(3).map((item) => (
                <TimelineItem key={item.title} item={item} />
              ))}
              <TimelineItem
                item={{
                  year: "Core Strength",
                  title: "Independent Project Ownership",
                  text: "Requirement gathering, development, testing, deployment, support calls, and real-time issue resolution.",
                }}
              />
            </div>
          )}
        </Motion.div>
      </div>
    </section>
  );
}

function TimelineItem({ item }) {
  return (
    <article className="timeline-item">
      <span>{item.year}</span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </article>
  );
}

const featuredProjects = [
  {
    icon: FiUsers,
    title: "CRM Software",
    text: "I built the customer management module for Eight Aim, a web and mobile platform that also handles billing and e-commerce.",
    project: "",
  },
  {
    icon: FiBriefcase,
    title: "HRMS",
    text: "I developed mobile screens for managing employees, assigning tasks, tracking bugs, and logging time across projects.",
    project: "",
  },
  {
    icon: FiFileText,
    title: "Billing Management",
    text: "I built a billing system for mobile service centres so staff can track repairs and manage invoices in one place.",
    project: "",
  },
  {
    icon: FiShoppingBag,
    title: "E-commerce Application",
    text: "I built a mobile marketplace where customers can buy new jewellery and sell their old pieces.",
    project: "Jewelry Marketplace",
  },
  {
    icon: FiBox,
    title: "Jewellery ERP Software",
    text: "I developed the mobile screens jewellers use to manage billing, sales, and customer records.",
    project: "",
  },
  {
    icon: FiLayers,
    title: "Digi Gold App",
    text: "I built the React Native screens for Digi Gold and jewellery savings schemes within the Zinger ERP app.",
    project: "",
  },
];

function CardWaves() {
  return (
    <svg
      className="card-waves"
      viewBox="0 0 600 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 18 }, (_, i) => (
        <path
          key={i}
          d={`M0 360 C220 ${345 - i * 17} 360 ${480 - i * 15} 620 ${i * 12 - 80}`}
        />
      ))}
    </svg>
  );
}

function GlassCards({ items, featured = false }) {
  return (
    <div className={featured ? "service-grid featured-grid" : "service-grid"}>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <Motion.article
            className="service-card"
            key={item.title}
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            transition={{
              duration: 0.55,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <CardWaves />
            <div className="card-content">
              <h3>
                <span className="service-icon" aria-hidden="true">
                  <Icon />
                </span>
                {item.title}
              </h3>
              {item.project && (
                <strong className="project-name">{item.project}</strong>
              )}
              <p>{item.text}</p>
            </div>
          </Motion.article>
        );
      })}
    </div>
  );
}

function Services() {
  return (
    <section
      data-nav="/#services"
      className="services-section section-pad"
      id="services"
    >
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>
          What I can build <span>for you.</span>
        </h2>
      </div>
      <GlassCards items={services} />
    </section>
  );
}

function FeaturedWork() {
  return (
    <section data-nav="/work" className="work-section section-pad">
      <div className="section-heading horizontal">
        <div>
          <p className="eyebrow">Projects</p>
          <h2>
            Projects I’ve <span>worked on</span>
          </h2>
        </div>
        <Link className="text-link" to="/work">
          See all work <FaArrowRight />
        </Link>
      </div>
      <GlassCards items={featuredProjects} featured />
    </section>
  );
}

function WorkPage() {
  return (
    <section className="page-section section-pad">
      <div className="section-heading">
        <p className="eyebrow">Real Time Projects</p>
        <h1>Projects across business platforms, mobile apps, ERP, and HRMS.</h1>
      </div>
      <ProjectGrid />
    </section>
  );
}

function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <Motion.article
          className="project-card"
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className={`project-art ${project.gradient}`}>
            <CardWaves />
            <div className="mini-phone">
              <span></span>
              <strong>{project.type}</strong>
              <em></em>
              <em></em>
            </div>
          </div>
          <div className="project-body">
            <p>{project.type}</p>
            <h3>{project.title}</h3>
            <span>{project.description}</span>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <small key={tag}>{tag}</small>
              ))}
            </div>
            <div className="project-links">
              {project.links.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                  target={link.href === "#" ? undefined : "_blank"}
                  rel={link.href === "#" ? undefined : "noreferrer"}
                >
                  {link.label} <FiExternalLink />
                </a>
              ))}
            </div>
          </div>
        </Motion.article>
      ))}
    </div>
  );
}

function ContactBanner() {
  return (
    <section
      data-nav="/contact"
      className="contact-banner"
      aria-labelledby="contact-invitation"
    >
      <CardWaves />
      <div>
        <h2 id="contact-invitation">
          Need a complete <span>web, mobile, or backend</span> solution?
        </h2>
      </div>
      <Link className="btn contact-action" to="/contact">
        Start a Conversation <FiArrowUpRight aria-hidden="true" />
      </Link>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="contact-page section-pad">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h1>Let’s talk about <span>your project.</span></h1>
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <CardWaves />
          <div className="contact-identity">
            <img src={images.tinyProfile} alt="" width="76" height="76" />
            <div>
              <h2>Ravindra Kumar M</h2>
              <p>Full Stack Developer</p>
            </div>
          </div>
          <a href="tel:+918940547520">
            <FaPhoneAlt aria-hidden="true" />
            <span><small>Phone</small>+91 8940547520</span>
          </a>
          <a href="mailto:ravindrakumar3156@gmail.com">
            <FiMail aria-hidden="true" />
            <span><small>Email</small>ravindrakumar3156@gmail.com</span>
          </a>
          <div className="social-row">
            <a
              href="https://www.linkedin.com/in/ravindrakumar-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/RamukRavindra"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.youtube.com/channel/UCBs6Q3yxaZJbDV1iZJ6B4iw"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.instagram.com/ravindra_d_kumar"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
        <form
          className="contact-form"
          action="mailto:ravindrakumar3156@gmail.com"
          method="post"
          encType="text/plain"
        >
          <CardWaves />
          <h2>Write a message</h2>
          <div className="contact-fields">
            <label>Name
              <input name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label>Email
              <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>Message
            <textarea name="message" rows="4" placeholder="What would you like to build?" required />
          </label>
          <div className="contact-submit">
            <button className="btn contact-action" type="submit">
              Open email draft <FiArrowUpRight aria-hidden="true" />
            </button>
            <small>Review and send in your email app.</small>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Copyright Ravindra Kumar M. Full Stack and Mobile Application Developer.
      </p>
    </footer>
  );
}

export default App;
