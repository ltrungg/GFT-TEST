import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requirePermission } from "@/lib/auth/authorization";
import { JobCreateForm } from "./job-create-form";

export const dynamic = "force-dynamic";

export default async function CreateJobPage() {
  await requirePermission("POST_JOB", "/jobs/create");
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href="/jobs">&lt;- Back to jobs</Link>
        <section className="page-hero page-hero-form">
          <div>
            <span className="eyebrow-pill">AI Job Analyzer</span>
            <h1>Create a job</h1>
            <p>Write the brief however you like. FitLance structures it for you.</p>
          </div>
          <span className="demo-note">Server-side analysis + persistence</span>
        </section>
        <JobCreateForm />
      </main>
      <SiteFooter />
    </div>
  );
}
