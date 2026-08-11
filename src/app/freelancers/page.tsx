import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { demoFreelancers } from "@/data/demo";

export default function FreelancersPage() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">Talent workspace</span>
            <h1>Freelancers</h1>
            <p>Profiles standardized by the FitLance CV Analyzer.</p>
          </div>
          <Link className="button button-primary" href="/freelancers/create">New profile</Link>
        </section>

        <section className="stat-strip" aria-label="Freelancer summary">
          <div><strong>24</strong><span>Profiles</span></div>
          <div><strong>18</strong><span>With evidence</span></div>
          <div><strong>7</strong><span>Available now</span></div>
        </section>

        <section className="content-section">
          <div className="section-heading-row">
            <div>
              <span className="section-kicker">TALENT DIRECTORY</span>
              <h2 className="section-title section-title-small">Profiles you can compare.</h2>
            </div>
            <span className="muted-copy">Demo data</span>
          </div>
          <div className="profile-grid">
            {demoFreelancers.map((freelancer) => (
              <article className="profile-card" key={freelancer.id}>
                <div className="profile-card-top">
                  <div className="avatar">{freelancer.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                  <div><h3>{freelancer.name}</h3><p>{freelancer.role}</p></div>
                  <span className="mini-score">{freelancer.score}%</span>
                </div>
                <p className="profile-meta">{freelancer.experience} <span className="dot-divider">|</span> {freelancer.location}</p>
                <div className="chip-row">{freelancer.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
                <div className="profile-card-bottom"><span className="availability"><span className="status-dot" />{freelancer.availability}</span><Link className="text-link" href="/freelancers/create">View profile <span aria-hidden="true">-&gt;</span></Link></div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
