import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireUser, roleLabels } from "@/lib/auth/authorization";

type DashboardProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardProps) {
  const user = await requireUser("/dashboard");
  const params = await searchParams;

  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="page-hero">
          <div>
            <span className="eyebrow-pill">{roleLabels[user.role]}</span>
            <h1>Welcome, {user.name}.</h1>
            <p>Your FitLance workspace is scoped to the permissions of your account.</p>
          </div>
          <span className="role-chip">Workspace active</span>
        </section>

        {params.error === "forbidden" && (
          <p className="permission-alert" role="alert">That workspace action is not available for your current role.</p>
        )}

        <section className="dashboard-grid">
          {(user.role === "CUSTOMER" || user.role === "ADMIN") && (
            <article className="dashboard-card">
              <span className="section-kicker">CUSTOMER FLOW</span>
              <h2>Find evidence-backed talent.</h2>
              <p>Create a structured job, calculate deterministic matches and inspect the roadmap behind each result.</p>
              <div className="dashboard-actions">
                <Link className="button button-primary button-small" href="/jobs/create">Post a job</Link>
                <Link className="text-link" href="/jobs">Open jobs</Link>
              </div>
            </article>
          )}
          {(user.role === "FREELANCER" || user.role === "ADMIN") && (
            <article className="dashboard-card dashboard-card-mint">
              <span className="section-kicker">FREELANCER FLOW</span>
              <h2>Turn your CV into proof.</h2>
              <p>Upload a PDF or paste profile text to build a normalized profile that can be compared fairly.</p>
              <div className="dashboard-actions">
                <Link className="button button-primary button-small" href="/freelancers/create">Create profile</Link>
                <Link className="text-link" href="/freelancers">Browse profiles</Link>
              </div>
            </article>
          )}
          {user.role === "ADMIN" && (
            <article className="dashboard-card dashboard-card-warning">
              <span className="section-kicker">ADMIN</span>
              <h2>Keep the marketplace trustworthy.</h2>
              <p>Review the synthetic catalog and use this role to test cross-workspace access.</p>
              <div className="dashboard-actions">
                <Link className="button button-secondary button-small" href="/admin">Open admin</Link>
              </div>
            </article>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
