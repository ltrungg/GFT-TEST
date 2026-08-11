import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FreelancerCreateForm } from "./freelancer-create-form";

export default function CreateFreelancerPage() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <Link className="back-link" href="/freelancers">&lt;- Back to freelancers</Link>
        <section className="page-hero page-hero-form">
          <div>
            <span className="eyebrow-pill">AI CV Analyzer</span>
            <h1>Create freelancer profile</h1>
            <p>Upload a CV or paste your profile. FitLance makes it comparable.</p>
          </div>
          <span className="demo-note">Demo UI - parser wiring pending</span>
        </section>
        <FreelancerCreateForm />
      </main>
      <SiteFooter />
    </div>
  );
}
