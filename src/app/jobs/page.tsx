import Link from "next/link";
import { UserRole } from "@prisma/client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth/authorization";
import { listJobsForUser } from "@/lib/mvp/service";
import { formatBudget, readJobProfile } from "@/lib/mvp/view-models";

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const user = await requireUser("/jobs");
  const jobs = await listJobsForUser(user);
  const canPost = user.role === UserRole.CUSTOMER || user.role === UserRole.ADMIN;
  const matchesReady = jobs.reduce((total, job) => total + job._count.matches, 0);
  const needsDetail = jobs.filter((job) => {
    const profile = readJobProfile(job.normalizedData, job.id);
    return !profile || profile.missingInformation.length > 0;
  }).length;

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">{user.role === UserRole.FREELANCER ? "Open opportunities" : "Customer workspace"}</span>
            <h1>Jobs</h1>
            <p>{user.role === UserRole.FREELANCER ? "Browse synthetic IT opportunities and understand the skills they require." : "Structured requirements extracted by the FitLance Job Analyzer."}</p>
          </div>
          {canPost && <Link className="button button-primary" href="/jobs/create">New job</Link>}
        </section>

        <section className="stat-strip" aria-label="Job summary">
          <div><strong>{jobs.length}</strong><span>{user.role === UserRole.FREELANCER ? "Open jobs" : "Visible jobs"}</span></div>
          <div><strong>{matchesReady}</strong><span>Matches ready</span></div>
          <div><strong>{needsDetail}</strong><span>Need more detail</span></div>
        </section>

        <section className="content-section">
          <div className="section-heading-row">
            <div><span className="section-kicker">IT JOB DIRECTORY</span><h2 className="section-title section-title-small">Realistic role patterns for testing.</h2></div>
            <span className="muted-copy">Synthetic data</span>
          </div>
          {jobs.length === 0 ? (
            <div className="empty-state"><h2>No jobs are visible for this account.</h2><p>Sign in as a customer or admin to create a job.</p></div>
          ) : (
            <div className="job-list">
              {jobs.map((job) => {
                const profile = readJobProfile(job.normalizedData, job.id);
                const canViewMatches = user.role === UserRole.ADMIN || (user.role === UserRole.CUSTOMER && job.ownerId === user.id);
                return (
                  <article className="list-card job-card" key={job.id}>
                    <div className="list-card-main">
                      <div className="card-overline"><span className="status-dot" />{job.status.toLowerCase()}</div>
                      <h3>{job.title}</h3>
                      <p>{job.category ?? profile?.domain ?? "IT / Software"} <span className="dot-divider">|</span> {job.location ?? "Location flexible"} <span className="dot-divider">|</span> {job.workMode ?? "Flexible"}</p>
                      <div className="chip-row">
                        {(profile?.skills ?? []).slice(0, 6).map((skill) => <span className={`skill-chip${skill.required ? " skill-chip-good" : ""}`} key={skill.name}>{skill.name}</span>)}
                      </div>
                    </div>
                    <div className="list-card-aside">
                      <span className="muted-copy">{formatBudget(job.budgetMin, job.budgetMax)}</span>
                      {canViewMatches ? <Link className="text-link" href={`/jobs/${job.id}/matches`}>View matches <span aria-hidden="true">-&gt;</span></Link> : <span className="muted-copy">Read-only view</span>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
