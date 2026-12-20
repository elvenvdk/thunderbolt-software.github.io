import { useState, type FormEvent } from "react";
import Logo from './assets/TBIconBlueText.png';
import constructionImage from './assets/c-dustin-91AQt9p4Mo8-unsplash1.png';
import "./App.css";

const capabilities = [
  {
    title: "Budget & Planning",
    description:
      "Build estimates, organize cost codes, and track budget changes against actual project costs.",
  },
  {
    title: "Contracts & Billing",
    description:
      "Manage contracts, schedules of values, change orders, and payment applications.",
  },
  {
    title: "Daily Activity Logs",
    description:
      "Capture daily work, labor, equipment, and material usage in one connected project record.",
  },
  {
    title: "Task Management",
    description:
      "Assign tasks, track progress, and coordinate work across office and field teams.",
  },
  {
    title: "Project Scheduling",
    description:
      "Plan activities, manage dependencies, and review upcoming work through multiple schedule views.",
  },
  {
    title: "Labor & Resources",
    description:
      "Track crews, labor costs, materials, and equipment against project activities.",
  },
  {
    title: "Documents & Drawings",
    description:
      "Organize project documents and drawings so teams can find the information they need.",
  },
  {
    title: "RFIs & Submittals",
    description:
      "Coordinate requests for information, submittals, reviews, and project responses.",
  },
  {
    title: "Safety & Quality",
    description:
      "Organize safety records, inspections, quality checks, and corrective actions.",
  },
];

const benefits = [
  {
    title: "Enter once, use everywhere",
    description:
      "Connect project records so information captured in one workflow can support budgeting, reporting, and cost tracking.",
  },
  {
    title: "Connect the field and office",
    description:
      "Give project managers and field teams a shared view of work, resources, and progress.",
  },
  {
    title: "Understand project costs",
    description:
      "Follow planned and actual costs across labor, materials, equipment, and contracts.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [result, setResult] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append(
      "access_key",
       import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    );

    formData.append("subject", "Thunderbolt CMS Demo Request");
    formData.append("replyto", "vanderkuech@icloud.com");
    formData.append("subject", "Thunderbolt CMS Demo Request");

    setSubmitting(true);
    setResult("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setResult("Your demo request was sent successfully!");
        form.reset();
      } else {
        setResult("Unable to send your request. Please try again.");
      }
    } catch {
      setResult("Connection error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container navbar">
          <a className="brand" href="#home" onClick={closeMenu}>
            <img src={Logo} alt="Thunderbolt logo" />
            <span>
              Thunderbolt
              <small>Software</small>
            </span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav
            id="main-nav"
            className={`navigation ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#platform" onClick={closeMenu}>
              Platform
            </a>
            <a href="#capabilities" onClick={closeMenu}>
              Capabilities
            </a>
            <a href="#about" onClick={closeMenu}>
              Company
            </a>
            <a
              className="button button-primary"
              href="#demo"
              onClick={closeMenu}
            >
              Request a Demo
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero" style={{
    backgroundImage: `
      linear-gradient(
        rgba(8, 19, 35, 0.75),
        rgba(8, 19, 35, 0.85)
      ),
      url("${constructionImage}")
    `,
  }}>
          <div className="container hero-content">
            <p className="eyebrow hero-eyebrow">
              Thunderbolt Construction Management System
            </p>

            <h1>
              Construction operations,
              <span> connected.</span>
            </h1>

            <p className="hero-description">
              Bring construction planning, field operations, and project
              costs together in one connected platform. Built for contractors
              who want to simplify workflows and maintain control over
              their projects.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#demo">
                Request a Demo →
              </a>

              <a className="button button-outline" href="#platform">
                Explore Thunderbolt CMS
              </a>
            </div>
          </div>
        </section>

        <section id="platform" className="section">
          <div className="container">
            <div className="section-intro">
              <p className="eyebrow">The Platform</p>
              <h2>One connected construction workspace.</h2>
              <p>
                Thunderbolt CMS is a construction management system
                designed for general contractors, subcontractors, and
                construction managers. It connects planning, field
                activity, and financial workflows throughout the
                project lifecycle.
              </p>
            </div>

            <div className="benefit-grid">
              {benefits.map((benefit, index) => (
                <article className="benefit-card" key={benefit.title}>
                  <span className="card-number">
                    0{index + 1}
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="capabilities" className="section section-muted">
          <div className="container">
            <div className="section-intro">
              <p className="eyebrow">CMS Capabilities</p>
              <h2>Tools across the project lifecycle.</h2>
              <p>
                Explore the workflows Thunderbolt is developing to
                support construction teams from estimating through
                project execution.
              </p>
            </div>

            <div className="capability-grid">
              {capabilities.map((capability, index) => (
                <article
                  className="capability-card"
                  key={capability.title}
                >
                  <span className="card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              ))}
            </div>

            <p className="availability-note">
              Thunderbolt CMS is in development. Contact us to discuss
              current feature availability and pilot opportunities.
            </p>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-layout">
            <div>
              <p className="eyebrow">About Thunderbolt Software</p>
              <h2>Software built for construction teams.</h2>
            </div>

            <div className="about-copy">
              <p>
                Thunderbolt Software develops connected software for
                construction operations. Our goal is to help contractors
                reduce duplicate data entry, coordinate work, and
                understand project performance.
              </p>
              <p>
                Our initial focus is on New York City contractors,
                with a long-term vision of supporting construction
                teams across North America.
              </p>
              <a className="text-link" href="#demo">
                Discuss a pilot or demo →
              </a>
            </div>
          </div>
        </section>

        <section id="demo" className="section demo-section">
          <div className="container demo-layout">
            <div className="demo-intro">
              <p className="eyebrow">Get in Touch</p>
              <h2>Request a Thunderbolt demo.</h2>
              <p>
                Tell us about your company and the construction
                workflows you would like to explore. We’ll follow up
                using the email address you provide.
              </p>
            </div>

            <form className="demo-form" onSubmit={onSubmit}>
              <div className="form-field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your company and what you'd like to see."
                  required
                />
              </div>

              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send Demo Request"}
              </button>

              <p className="form-result" role="status" aria-live="polite">
                {result}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <span>
            © {new Date().getFullYear()} Thunderbolt Software
          </span>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;