import Link from "next/link";
import { UserRole } from "@prisma/client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth/authorization";
import { listProfilesForUser } from "@/lib/mvp/service";
import { readFreelancerProfile } from "@/lib/mvp/view-models";

export const dynamic = "force-dynamic";

export default async function FreelancersPage() {
  const user = await requireUser("/freelancers");
  const profiles = await listProfilesForUser(user);
  const canCreate = user.role === UserRole.FREELANCER || user.role === UserRole.ADMIN;
  const evidenceCount = profiles.filter((profile) => Boolean(profile.rawText || profile.normalizedData)).length;

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">{user.role === UserRole.CUSTOMER ? "Talent directory" : "Talent workspace"}</span>
            <h1>Freelancers</h1>
            <p>{user.role === UserRole.CUSTOMER ? "Profiles standardized by the FitLance CV Analyzer." : "Build a profile that shows evidence, not just keywords."}</p>
          </div>
          {canCreate && <Link className="button button-primary" href="/freelancers/create">New profile</Link>}
        </section>

        <section className="stat-strip" aria-label="Freelancer summary">
          <div><strong>{profiles.length}</strong><span>Visible profiles</span></div>
          <div><strong>{evidenceCount}</strong><span>With evidence</span></div>
          <div><strong>{profiles.filter((profile) => profile.availability).length}</strong><span>Availability stated</span></div>
        </section>

        <section className="content-section">
          <div className="section-heading-row">
            <div><span className="section-kicker">IT TALENT DIRECTORY</span><h2 className="section-title section-title-small">Profiles you can compare.</h2></div>
            <span className="muted-copy">Synthetic data</span>
          </div>
          {profiles.length === 0 ? (
            <div className="empty-state"><h2>Your profile is not created yet.</h2><p>Upload a CV or paste your experience to start matching.</p><Link className="button button-primary" href="/freelancers/create">Create profile</Link></div>
          ) : (
            <div className="profile-grid">
              {profiles.map((profile) => {
                const normalized = readFreelancerProfile(profile.normalizedData, profile.id);
                const name = normalized?.displayName ?? profile.displayName;
                const title = normalized?.professionalTitle ?? profile.professionalTitle ?? "IT Freelancer";
                const skills = normalized?.skills ?? [];
                return (
                  <article className="profile-card" key={profile.id}>
                    <div className="profile-card-top">
                      <div className="avatar">{name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                      <div><h3>{name}</h3><p>{title}</p></div>
                      <span className="mini-score">{normalized?.profileCompleteness ?? "--"}{normalized ? "%" : ""}</span>
                    </div>
                    <p className="profile-meta">{normalized?.experienceLevel ?? "Unknown"} <span className="dot-divider">|</span> {profile.location ?? "Location flexible"}</p>
                    <div className="chip-row">{skills.slice(0, 5).map((skill) => <span className="skill-chip skill-chip-good" key={skill.name}>{skill.name}</span>)}</div>
                    <div className="profile-card-bottom"><span className="availability"><span className="status-dot" />{profile.availability ?? "Availability not stated"}</span>{user.role === UserRole.CUSTOMER && <span className="muted-copy">Use job matching to compare</span>}</div>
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
