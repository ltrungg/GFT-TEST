import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { demoFreelancers, demoJobs } from "@/data/demo";

const rankedCandidates = [
  { freelancerId: "minh-anh", matched: "5/5 required skills matched", note: "2.5 years experience and strong e-commerce evidence.", label: "Excellent match" },
  { freelancerId: "huy-tran", matched: "4/5 required skills matched", note: "Missing Next.js, but brings backend and deployment evidence.", label: "Good match" },
  { freelancerId: "bao-nguyen", matched: "3/5 required skills matched", note: "Strong API and database profile; frontend evidence is lighter.", label: "Potential match" },
  { freelancerId: "linh-tran", matched: "2/5 required skills matched", note: "Product design strength with limited implementation evidence.", label: "Potential match" },
  { freelancerId: "thao-le", matched: "2/5 required skills matched", note: "Promising frontend foundation; needs more experience for this role.", label: "Low match" }
];

export default function JobMatchesPage() {
  const job = demoJobs[0];

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href="/jobs">&lt;- Back to jobs</Link>
        <section className="match-job-summary">
          <div>
            <span className="eyebrow-pill">Matching results</span>
            <h1>{job.title}</h1>
            <p>{job.company} <span className="dot-divider">|</span> {job.location} <span className="dot-divider">|</span> {job.mode}</p>
          </div>
          <div className="job-requirements"><span className="analysis-label">Required skills</span><div className="chip-row">{job.skills.map((skill) => <span className="skill-chip skill-chip-good" key={skill}>{skill}</span>)}</div><span className="muted-copy">Minimum experience: 2+ years</span></div>
        </section>

        <section className="ranking-toolbar"><div><span className="section-kicker">RANKED FREELANCERS</span><h2 className="section-title section-title-small">The best evidence rises to the top.</h2></div><div className="filter-row"><label>Sort <select defaultValue="highest"><option value="highest">Highest match</option><option value="experience">Experience</option></select></label><label>Minimum score <select defaultValue="all"><option value="all">All scores</option><option value="70">70%+</option><option value="85">85%+</option></select></label></div></section>

        <div className="ranking-list">
          {rankedCandidates.map((candidate, index) => {
            const freelancer = demoFreelancers.find((item) => item.id === candidate.freelancerId)!;
            return (
              <article className="ranking-card" key={candidate.freelancerId}>
                <span className="rank-number">#{index + 1}</span>
                <div className="ranking-avatar avatar">{freelancer.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                <div className="ranking-profile"><h3>{freelancer.name}</h3><p>{freelancer.role} <span className="dot-divider">|</span> {freelancer.experience}</p><div className="chip-row">{freelancer.skills.slice(0, 4).map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div><strong className={`match-label match-label-${index < 2 ? "good" : index < 4 ? "potential" : "low"}`}>{candidate.label}</strong><p className="ranking-note">{candidate.matched}. {candidate.note}</p></div>
                <div className="ranking-score"><div className={`score-ring score-ring-${freelancer.score}`}><span>{freelancer.score}%</span></div><Link className="button button-secondary button-small" href={`/matches/${freelancer.id}-booking`}>View Match Details</Link></div>
              </article>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
