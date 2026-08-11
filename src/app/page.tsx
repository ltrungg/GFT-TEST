import Link from "next/link";
import { MatchPreviewCard } from "@/components/match-preview-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const capabilities = [
  {
    number: "01",
    title: "AI Job Analysis",
    detail: "Turn unclear job descriptions into structured requirements."
  },
  {
    number: "02",
    title: "AI Profile Analysis",
    detail: "Transform CVs into comparable freelancer profiles."
  },
  {
    number: "03",
    title: "Explainable Matching",
    detail: "Understand not only who matches, but why."
  },
  {
    number: "04",
    title: "Skill Development",
    detail: "Discover missing skills and personalized roadmaps."
  }
];

export default function Home() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="content-width hero-grid">
            <div className="hero-copy-block">
              <span className="eyebrow-pill">Explainable AI matching</span>
              <h1>Find the right freelancer with evidence, not guesswork.</h1>
              <p className="hero-copy">
                Analyze jobs, understand freelancer profiles and discover the best
                match with reasoning you can actually inspect.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/jobs/create">
                  Post a Job
                </Link>
                <Link className="button button-secondary" href="/freelancers/create">
                  Create Freelancer Profile
                </Link>
              </div>
            </div>
            <MatchPreviewCard />
          </div>
        </section>

        <section className="content-width feature-section">
          <div className="section-kicker">THE PRODUCT LOOP</div>
          <h2 className="section-title">Four AI capabilities, one workflow.</h2>
          <div className="feature-grid">
            {capabilities.map((capability) => (
              <article className="feature-card" key={capability.number}>
                <span className="feature-number">{capability.number}</span>
                <div className="feature-icon" aria-hidden="true">{capability.number}</div>
                <h3>{capability.title}</h3>
                <p>{capability.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-width proof-section">
          <div className="proof-copy">
            <span className="section-kicker">WHY FITLANCE</span>
            <h2 className="section-title">A low score should explain what to do next.</h2>
            <p>
              FitLance keeps matching rules deterministic, shows the evidence behind
              a recommendation, and turns skill gaps into a practical growth path.
            </p>
            <Link className="text-link" href="/how-it-works">See how it works <span aria-hidden="true">-&gt;</span></Link>
          </div>
          <div className="proof-stat-card">
            <span className="proof-stat-label">MATCH RESULT</span>
            <strong>91%</strong>
            <span>Excellent match</span>
            <div className="proof-line"><span style={{ width: "91%" }} /></div>
            <p>3 strengths identified. 1 skill gap mapped to a roadmap.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
