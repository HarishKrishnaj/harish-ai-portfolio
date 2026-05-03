import Image from "next/image";
import Link from "next/link";
import {
  achievements,
  contactDetails,
  explorationThemes,
  focusAreas,
  getPortfolioData,
  journeyMilestones,
  narrativeHighlights,
  socials,
} from "@/lib/github";

export const revalidate = 3600;

function formatMonthYear(dateString: string) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function formatWholeNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export default async function Home() {
  const { featuredProjects, languageBreakdown, metrics, profile, recentRepositories } =
    await getPortfolioData();

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a className="brand-lockup" href="#top">
          <span className="brand-mark">HKJ</span>
          <span className="brand-text">Harish Krishna J</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <a className="nav-link" href="#signals">
            Signal
          </a>
          <a className="nav-link" href="#projects">
            Projects
          </a>
          <a className="nav-link" href="#journey">
            Journey
          </a>
          <a className="nav-link" href="#github">
            GitHub
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <section className="section hero-section" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Public profile snapshot from May 3, 2026</p>
            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-lede">
              AI engineer in the making, building agentic systems, RAG workflows,
              and civic-tech products that feel useful in the real world.
            </p>
            <p className="hero-support">
              Based on the public signals from LinkedIn and GitHub, the story is
              clear: a pre-final-year builder from Sethu Institute of Technology
              focused on LLMs, automation, and applied AI experiences.
            </p>

            <div className="badge-row" aria-label="Highlights">
              <span className="badge">B.Tech AI &amp; Data Science</span>
              <span className="badge">Open to internships</span>
              <span className="badge">LLMs, Agents, RAG, Automation</span>
            </div>

            <div className="hero-actions">
              <Link className="button" href="#projects">
                Explore projects
              </Link>
              <Link
                className="button button-secondary"
                href={profile.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                Visit GitHub
              </Link>
              <Link
                className="button button-ghost"
                href={profile.linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                View LinkedIn
              </Link>
            </div>

            <div className="metrics-grid">
              <article className="metric-card">
                <span className="metric-value">
                  {formatWholeNumber(metrics.publicRepos)}+
                </span>
                <span className="metric-label">public repositories</span>
              </article>
              <article className="metric-card">
                <span className="metric-value">
                  {formatWholeNumber(metrics.followers)}
                </span>
                <span className="metric-label">GitHub followers</span>
              </article>
              <article className="metric-card">
                <span className="metric-value">
                  {formatWholeNumber(metrics.yearsOnGitHub)}
                </span>
                <span className="metric-label">years building on GitHub</span>
              </article>
              <article className="metric-card">
                <span className="metric-value">
                  {formatWholeNumber(metrics.activeLanguages)}
                </span>
                <span className="metric-label">active language lanes</span>
              </article>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="portrait-wrap">
              <div className="portrait-ring">
                <Image
                  alt="Harish Krishna J GitHub avatar"
                  className="portrait"
                  height={440}
                  priority
                  src={profile.avatarUrl}
                  width={440}
                />
              </div>
            </div>

            <div className="surface-card signal-card">
              <p className="card-kicker">Profile readout</p>
              <ul className="signal-list">
                <li>
                  <span>Base</span>
                  <strong>{profile.location}</strong>
                </li>
                <li>
                  <span>Focus</span>
                  <strong>AI engineering, automation, explainable demos</strong>
                </li>
                <li>
                  <span>Current chapter</span>
                  <strong>Pre-final year student builder</strong>
                </li>
                <li>
                  <span>Looking for</span>
                  <strong>AI and applied ML internship opportunities</strong>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="signals">
        <div className="section-heading">
          <p className="eyebrow">What the profiles say</p>
          <h2 className="section-title">A portfolio shaped by clear public signals</h2>
          <p className="section-copy">
            Instead of generic personal-site filler, this portfolio leans into the
            themes that show up repeatedly across Harish&apos;s public footprint.
          </p>
        </div>

        <div className="highlights-grid">
          {narrativeHighlights.map((highlight) => (
            <article className="surface-card highlight-card" key={highlight.title}>
              <h3 className="card-title">{highlight.title}</h3>
              <p className="card-text">{highlight.text}</p>
            </article>
          ))}
        </div>

        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="surface-card focus-card" key={area.title}>
              <p className="card-kicker">{area.title}</p>
              <p className="card-text">{area.text}</p>
              <ul className="inline-list">
                {area.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Featured builds</p>
          <h2 className="section-title">Projects that already tell a strong story</h2>
          <p className="section-copy">
            These are the repos and public concepts that best represent the current
            direction: applied AI, product thinking, and systems that teach or help.
          </p>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <article className="surface-card project-card" key={project.title}>
              <div className="project-header">
                <div>
                  <p className="card-kicker">{project.category}</p>
                  <h3 className="card-title">{project.title}</h3>
                </div>
                <span className="project-language">{project.language}</span>
              </div>

              <p className="card-text">{project.description}</p>

              <ul className="bullet-list">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="chip-row">
                {project.stack.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <div className="project-meta">
                  <span>{project.stars} stars</span>
                  <span>Updated {formatMonthYear(project.updatedAt)}</span>
                </div>

                <div className="project-links">
                  <Link href={project.repoUrl} rel="noreferrer" target="_blank">
                    {project.repoLabel}
                  </Link>
                  {project.demoUrl ? (
                    <Link href={project.demoUrl} rel="noreferrer" target="_blank">
                      {project.demoLabel}
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="journey">
        <div className="split-grid">
          <article className="surface-card">
            <div className="section-heading section-heading-compact">
              <p className="eyebrow">Current path</p>
              <h2 className="section-title">Where the journey is right now</h2>
            </div>

            <div className="timeline">
              {journeyMilestones.map((milestone) => (
                <div className="timeline-item" key={milestone.title}>
                  <p className="timeline-period">{milestone.period}</p>
                  <h3 className="card-title">{milestone.title}</h3>
                  <p className="card-text">{milestone.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card">
            <div className="section-heading section-heading-compact">
              <p className="eyebrow">Exploration lanes</p>
              <h2 className="section-title">What is expanding next</h2>
            </div>

            <div className="exploration-list">
              {explorationThemes.map((theme) => (
                <div className="exploration-item" key={theme.title}>
                  <h3 className="card-title">{theme.title}</h3>
                  <p className="card-text">{theme.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section section-muted" id="achievements">
        <div className="section-heading">
          <p className="eyebrow">Recognition</p>
          <h2 className="section-title">Achievements highlighted from your LinkedIn story</h2>
          <p className="section-copy">
            These wins add useful social proof to the portfolio and make the builder
            journey feel more concrete than a project list alone.
          </p>
        </div>

        <div className="highlights-grid">
          {achievements.map((achievement) => (
            <article className="surface-card highlight-card" key={achievement.title}>
              <h3 className="card-title">{achievement.title}</h3>
              <p className="card-text">{achievement.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted" id="github">
        <div className="section-heading">
          <p className="eyebrow">Live GitHub pulse</p>
          <h2 className="section-title">A quick read of the public code footprint</h2>
          <p className="section-copy">
            The site pulls from GitHub so the repo mix, timeline, and language spread
            stay aligned with the public profile.
          </p>
        </div>

        <div className="split-grid">
          <article className="surface-card">
            <h3 className="card-title">Recently active repositories</h3>
            <div className="repo-list">
              {recentRepositories.map((repository) => (
                <div className="repo-item" key={repository.name}>
                  <div className="repo-head">
                    <h4>{repository.name}</h4>
                    <span>{repository.language}</span>
                  </div>
                  <p className="repo-description">{repository.description}</p>
                  <div className="repo-meta">
                    <span>Updated {formatMonthYear(repository.updatedAt)}</span>
                    <span>{repository.stars} stars</span>
                    <Link href={repository.repoUrl} rel="noreferrer" target="_blank">
                      Open repo
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card">
            <h3 className="card-title">Language spread</h3>
            <p className="card-text">
              Public repositories currently span classic ML, automation, mobile work,
              interactive JavaScript, and foundational programming tracks.
            </p>

            <div className="language-grid">
              {languageBreakdown.map((language) => (
                <div className="language-card" key={language.name}>
                  <span className="language-name">{language.name}</span>
                  <span className="language-count">{language.count} repos</span>
                </div>
              ))}
            </div>

            <p className="github-bio">{profile.bio}</p>
          </article>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="surface-card cta-card">
          <p className="eyebrow">Let&apos;s connect</p>
          <h2 className="section-title">Built for internships, collaborations, and real conversations</h2>
          <p className="section-copy">
            If you are hiring for applied AI, agent systems, RAG products, or technical
            prototyping, Harish&apos;s public work already provides a strong starting point.
          </p>

          <div className="contact-grid" aria-label="Contact details">
            {contactDetails.map((detail) => (
              <Link
                className="contact-card"
                href={detail.href}
                key={detail.label}
                rel="noreferrer"
                target="_blank"
              >
                <span className="contact-label">{detail.label}</span>
                <strong className="contact-value">{detail.value}</strong>
              </Link>
            ))}
          </div>

          <div className="hero-actions">
            {socials.map((social) => (
              <Link
                className="button"
                href={social.href}
                key={social.label}
                rel="noreferrer"
                target="_blank"
              >
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
