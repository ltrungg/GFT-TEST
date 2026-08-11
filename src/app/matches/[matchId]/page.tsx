import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const breakdown = [
  { label: "Required skills", value: "36 / 40", width: "90%" },
  { label: "Preferred skills", value: "9 / 10", width: "90%" },
  { label: "Experience", value: "14 / 15", width: "93%" },
  { label: "Domain", value: "15 / 15", width: "100%" },
  { label: "Projects", value: "8 / 10", width: "80%" },
  { label: "Profile completeness", value: "5 / 5", width: "100%" },
  { label: "Other requirements", value: "4 / 5", width: "80%" }
];

const roadmap = [
  { week: "Week 1", title: "PostgreSQL fundamentals", topics: "Tables, relationships, JOINs and indexes.", project: "Design a database for an e-commerce store." },
  { week: "Week 2", title: "REST API development", topics: "CRUD, authentication, API design and errors.", project: "Build a typed product and order API." },
  { week: "Week 3", title: "Docker foundations", topics: "Dockerfile, images, containers and compose.", project: "Containerize the API and database locally." },
  { week: "Week 4", title: "Deployment basics", topics: "AWS, environment variables and basic CI/CD.", project: "Deploy the demo with a repeatable pipeline." }
];

export default function MatchDetailPage() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href="/jobs/booking-dashboard/matches">&lt;- Back to matches</Link>
        <section className="match-detail-hero">
          <div className="profile-result-heading"><div className="avatar avatar-large">MA</div><div><span className="eyebrow-pill">Match detail</span><h1>Nguyen Minh Anh</h1><p>Frontend Developer <span className="dot-divider">|</span> 2.5 years experience <span className="dot-divider">|</span> E-commerce</p></div></div>
          <div className="detail-score"><div className="score-ring score-ring-91"><span>91%</span></div><strong>Excellent match</strong><span>for Fullstack Developer</span></div>
        </section>

        <section className="detail-grid">
          <div className="detail-main">
            <div className="detail-section"><div className="section-heading-row"><div><span className="section-kicker">SCORE BREAKDOWN</span><h2 className="section-title section-title-small">Why this score?</h2></div><span className="muted-copy">Deterministic engine</span></div><div className="breakdown-list">{breakdown.map((item) => <div className="breakdown-item" key={item.label}><div className="meter-label"><span>{item.label}</span><strong>{item.value}</strong></div><div className="meter"><span style={{ width: item.width }} /></div></div>)}</div></div>
            <div className="detail-section"><span className="section-kicker">EXPLANATION</span><h2 className="section-title section-title-small">Why this freelancer matches.</h2><ul className="reason-list"><li>React, Next.js and TypeScript match the core frontend requirements.</li><li>2.5 years of experience meets the role requirement.</li><li>Previous dashboard work provides relevant product evidence.</li><li>The profile has strong e-commerce and SaaS domain signals.</li></ul></div>
            <div className="detail-section"><span className="section-kicker">SKILL GAP</span><h2 className="section-title section-title-small">What to strengthen next.</h2><p className="detail-copy">The profile is strongest on frontend delivery. The remaining gap is backend database depth and deployment evidence required for a fullstack role.</p><div className="chip-row"><span className="skill-chip skill-chip-gap">PostgreSQL</span><span className="skill-chip skill-chip-gap">Docker</span><span className="skill-chip skill-chip-gap">AWS</span></div></div>
          </div>
          <aside className="detail-side"><div className="coverage-card"><span className="section-kicker">SKILL COVERAGE</span><div className="coverage-number"><strong>58%</strong><span>current coverage</span></div><div className="coverage-arrow">-&gt;</div><div className="coverage-number coverage-projected"><strong>~80%</strong><span>after roadmap</span></div><p>Projected coverage is an estimate based on the job requirements and does not guarantee future hiring outcomes.</p></div></aside>
        </section>

        <section className="roadmap-section"><div className="section-heading-row"><div><span className="section-kicker">AI DEVELOPMENT ROADMAP</span><h2 className="section-title">A four-week route from gap to evidence.</h2></div><span className="demo-note">Roadmap preview</span></div><div className="roadmap-list">{roadmap.map((item) => <article className="roadmap-item" key={item.week}><span className="roadmap-week">{item.week}</span><div><h3>{item.title}</h3><p>{item.topics}</p><strong>Mini project: {item.project}</strong></div></article>)}</div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
