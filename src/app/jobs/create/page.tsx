import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JobCreateForm } from "./job-create-form";

export default function CreateJobPage() {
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
          <span className="demo-note">Demo UI - provider wiring pending</span>
        </section>
        <JobCreateForm />
      </main>
      <SiteFooter />
    </div>
  );
}
