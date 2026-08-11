import { UserRole } from "@prisma/client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireRole } from "@/lib/auth/authorization";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireRole([UserRole.ADMIN], "/admin");
  const [userCount, jobCount, profileCount, skills] = await Promise.all([
    db.user.count(),
    db.job.count(),
    db.freelancerProfile.count(),
    db.skillCatalog.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] })
  ]);

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">Admin console</span>
            <h1>Marketplace control room.</h1>
            <p>Review the role model and the synthetic IT skill catalog used by the MVP test flow.</p>
          </div>
        </section>
        <section className="stat-strip" aria-label="Platform summary">
          <div><strong>{userCount}</strong><span>Accounts</span></div>
          <div><strong>{jobCount}</strong><span>Jobs</span></div>
          <div><strong>{profileCount}</strong><span>Freelancer profiles</span></div>
        </section>
        <section className="content-section">
          <div className="section-heading-row">
            <div><span className="section-kicker">SKILL CATALOG</span><h2 className="section-title section-title-small">IT roles are testable by domain.</h2></div>
            <span className="muted-copy">{skills.length} normalized skills</span>
          </div>
          <div className="catalog-grid">
            {skills.map((skill) => (
              <article className="catalog-card" key={skill.id}>
                <span className="catalog-category">{skill.category}</span>
                <h3>{skill.name}</h3>
                <p>{skill.aliases.join(" · ") || "No aliases"}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
