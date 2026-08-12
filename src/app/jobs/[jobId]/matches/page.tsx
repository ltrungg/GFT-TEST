import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireRole } from "@/lib/auth/authorization";
import { recalculateMatchesAction } from "@/lib/mvp/actions";
import { getJobWithMatches } from "@/lib/mvp/service";
import { formatBudget, matchLabel, readFreelancerProfile, readJobProfile } from "@/lib/mvp/view-models";
import type { MatchResult } from "@/features/matching/domain/types";
import { PendingSubmitButton } from "@/components/pending-submit-button";

type JobMatchesPageProps = {
  params: Promise<{ jobId: string }>;
};

export const dynamic = "force-dynamic";

export default async function JobMatchesPage({ params }: JobMatchesPageProps) {
  const user = await requireRole(["ADMIN", "CUSTOMER"], "/jobs");
  const { jobId } = await params;
  const job = await getJobWithMatches(jobId, user);
  if (!job) {
    notFound();
  }
  const jobProfile = readJobProfile(job.normalizedData, job.id);
  if (!jobProfile) {
    notFound();
  }

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href="/jobs">&lt;- Back to jobs</Link>
        <section className="match-job-summary">
          <div>
            <span className="eyebrow-pill">Matching results</span>
            <h1>{job.title}</h1>
            <p>{job.category ?? jobProfile.domain ?? "IT / Software"} <span className="dot-divider">|</span> {job.location ?? "Location flexible"} <span className="dot-divider">|</span> {job.workMode ?? "Flexible"}</p>
          </div>
          <div className="job-requirements"><span className="analysis-label">Required and preferred skills</span><div className="chip-row">{jobProfile.skills.map((skill) => <span className={`skill-chip${skill.required ? " skill-chip-good" : ""}`} key={skill.name}>{skill.name}</span>)}</div><span className="muted-copy">{formatBudget(job.budgetMin, job.budgetMax)} <span className="dot-divider">|</span> {jobProfile.experienceLevel} level</span></div>
        </section>

        <section className="ranking-toolbar">
          <div><span className="section-kicker">RANKED FREELANCERS</span><h2 className="section-title section-title-small">The best evidence rises to the top.</h2></div>
          <form action={recalculateMatchesAction}><input type="hidden" name="jobId" value={job.id} /><PendingSubmitButton className="button button-secondary button-small" idleLabel="Recalculate matches" pendingLabel="Recalculating..." /></form>
        </section>

        {job.matches.length === 0 ? (
          <div className="empty-state"><h2>No matches yet.</h2><p>Add a normalized freelancer profile, then run the matcher again.</p></div>
        ) : (
          <div className="ranking-list">
            {job.matches.map((match, index) => {
              const result = match.resultData as unknown as MatchResult;
              const freelancer = readFreelancerProfile(match.freelancer.normalizedData, match.freelancer.id);
              const name = freelancer?.displayName ?? match.freelancer.displayName;
              const skills = freelancer?.skills ?? [];
              return (
                <article className="ranking-card" key={match.id}>
                  <span className="rank-number">#{index + 1}</span>
                  <div className="ranking-avatar avatar">{name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                  <div className="ranking-profile"><h3>{name}</h3><p>{freelancer?.professionalTitle ?? match.freelancer.professionalTitle ?? "IT Freelancer"} <span className="dot-divider">|</span> {freelancer?.experienceLevel ?? "Unknown"}</p><div className="chip-row">{skills.slice(0, 5).map((skill) => <span className="skill-chip skill-chip-good" key={skill.name}>{skill.name}</span>)}</div><strong className={`match-label match-label-${match.score >= 85 ? "good" : match.score >= 55 ? "potential" : "low"}`}>{matchLabel(match.score)}</strong><p className="ranking-note">{result.matchedSkills.length} matched skills, {result.missingSkills.length} skill gaps. {result.reasons[0]?.message ?? "Deterministic result stored."}</p></div>
                  <div className="ranking-score"><div className="score-ring" style={{ background: `conic-gradient(var(--success) 0 ${match.score}%, #e5edf1 ${match.score}% 100%)` }}><span>{match.score}%</span></div><Link className="button button-secondary button-small" href={`/matches/${match.id}`}>View details</Link></div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
