import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { demoJobs } from "@/data/demo";

export default function JobsPage() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">Customer workspace</span>
            <h1>Jobs</h1>
            <p>Structured requirements extracted by the FitLance Job Analyzer.</p>
          </div>
          <Link className="button button-primary" href="/jobs/create">New job</Link>
        </section>

        <section className="stat-strip" aria-label="Job summary">
          <div><strong>3</strong><span>Active jobs</span></div>
          <div><strong>12</strong><span>Matches ready</span></div>
          <div><strong>1</strong><span>Needs more detail</span></div>
        </section>

        <section className="content-section">
          <div className="section-heading-row">
            <div>
              <span className="section-kicker">YOUR JOBS</span>
              <h2 className="section-title section-title-small">Turn a brief into a better search.</h2>
            </div>
            <span className="muted-copy">Demo data</span>
          </div>
          <div className="job-list">
            {demoJobs.map((job) => (
              <article className="list-card job-card" key={job.id}>
                <div className="list-card-main">
                  <div className="card-overline"><span className="status-dot" />{job.status}</div>
                  <h3>{job.title}</h3>
                  <p>{job.company} <span className="dot-divider">|</span> {job.location} <span className="dot-divider">|</span> {job.mode}</p>
                  <div className="chip-row">
                    {job.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                  </div>
                </div>
                <div className="list-card-aside">
                  <span className="muted-copy">{job.posted}</span>
                  <Link className="text-link" href={`/jobs/${job.id}/matches`}>View matches <span aria-hidden="true">-&gt;</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
