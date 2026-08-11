import Link from "next/link";
import { notFound } from "next/navigation";
import { roadmapSchema } from "@/lib/ai/contracts";
import { requireUser } from "@/lib/auth/authorization";
import { getMatchForUser } from "@/lib/mvp/service";
import { matchLabel, readFreelancerProfile } from "@/lib/mvp/view-models";
import type { MatchResult } from "@/features/matching/domain/types";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RoadmapForm } from "./roadmap-form";

type MatchDetailPageProps = {
  params: Promise<{ matchId: string }>;
};

export const dynamic = "force-dynamic";

export default async function MatchDetailPage({ params }: MatchDetailPageProps) {
  const user = await requireUser("/matches");
  const { matchId } = await params;
  const match = await getMatchForUser(matchId, user);
  if (!match) {
    notFound();
  }

  const result = match.resultData as unknown as MatchResult;
  const freelancer = readFreelancerProfile(match.freelancer.normalizedData, match.freelancer.id);
  const name = freelancer?.displayName ?? match.freelancer.displayName;
  const roadmap = match.roadmap ? roadmapSchema.safeParse(match.roadmap.data).data : null;
  const weights = [
    ["Required skills", result.breakdown.requiredSkills, 40],
    ["Preferred skills", result.breakdown.preferredSkills, 10],
    ["Experience", result.breakdown.experience, 15],
    ["Domain", result.breakdown.domain, 15],
    ["Projects", result.breakdown.projects, 10],
    ["Profile completeness", result.breakdown.profileCompleteness, 5],
    ["Other requirements", result.breakdown.otherRequirements, 5]
  ] as const;

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href={`/jobs/${match.job.id}/matches`}>&lt;- Back to matches</Link>
        <section className="match-detail-hero">
          <div className="profile-result-heading"><div className="avatar avatar-large">{name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div><div><span className="eyebrow-pill">Match detail</span><h1>{name}</h1><p>{freelancer?.professionalTitle ?? match.freelancer.professionalTitle ?? "IT Freelancer"} <span className="dot-divider">|</span> {freelancer?.experienceLevel ?? "Unknown"} experience <span className="dot-divider">|</span> {freelancer?.domains.join(", ") ?? "Software"}</p></div></div>
          <div className="detail-score"><div className="score-ring" style={{ background: `conic-gradient(var(--success) 0 ${match.score}%, #e5edf1 ${match.score}% 100%)` }}><span>{match.score}%</span></div><strong>{matchLabel(match.score)}</strong><span>for {match.job.title}</span></div>
        </section>

        <section className="detail-grid">
          <div className="detail-main">
            <div className="detail-section"><div className="section-heading-row"><div><span className="section-kicker">SCORE BREAKDOWN</span><h2 className="section-title section-title-small">Why this score?</h2></div><span className="muted-copy">Deterministic engine</span></div><div className="breakdown-list">{weights.map(([label, value, max]) => <div className="breakdown-item" key={label}><div className="meter-label"><span>{label}</span><strong>{value} / {max}</strong></div><div className="meter"><span style={{ width: `${Math.round((value / max) * 100)}%` }} /></div></div>)}</div></div>
            <div className="detail-section"><span className="section-kicker">EXPLANATION</span><h2 className="section-title section-title-small">Why this freelancer matches.</h2><ul className="reason-list">{result.reasons.map((reason, index) => <li key={`${reason.message}-${index}`}>{reason.message}</li>)}</ul></div>
            <div className="detail-section"><span className="section-kicker">SKILL GAP</span><h2 className="section-title section-title-small">What to strengthen next.</h2><p className="detail-copy">The matcher identified these missing or below-level requirements from the normalized job and freelancer profiles.</p><div className="chip-row">{result.missingSkills.length > 0 ? result.missingSkills.map((skill) => <span className="skill-chip skill-chip-gap" key={skill}>{skill}</span>) : <span className="skill-chip skill-chip-good">No required skill gaps</span>}</div></div>
          </div>
          <aside className="detail-side"><div className="coverage-card"><span className="section-kicker">SKILL COVERAGE</span><div className="coverage-number"><strong>{match.score}%</strong><span>current match score</span></div><div className="coverage-arrow">-&gt;</div><div className="coverage-number coverage-projected"><strong>{Math.min(100, match.score + result.missingSkills.length * 5)}%</strong><span>after evidence roadmap</span></div><p>Projected coverage is a planning estimate, not a hiring guarantee.</p></div></aside>
        </section>

        <section className="roadmap-section"><div className="section-heading-row"><div><span className="section-kicker">AI DEVELOPMENT ROADMAP</span><h2 className="section-title">A practical route from gap to evidence.</h2></div>{!roadmap && <RoadmapForm matchId={match.id} />}</div>{roadmap ? <div className="roadmap-list">{roadmap.items.map((item, index) => <article className="roadmap-item" key={`${item.skill}-${index}`}><span className="roadmap-week">Step {index + 1} · {item.priority}</span><div><h3>{item.skill}</h3><p>{item.goal} {item.action}</p><strong>Estimated effort: {item.estimatedEffort}</strong></div></article>)}</div> : <div className="empty-state"><h2>Roadmap not generated yet.</h2><p>Generate a validated roadmap from the deterministic skill gaps.</p></div>}</section>
      </main>
      <SiteFooter />
    </div>
  );
}
