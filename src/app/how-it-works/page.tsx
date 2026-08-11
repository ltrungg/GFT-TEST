import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const steps = [
  {
    number: "01",
    title: "Describe the job in plain language",
    detail: "The AI Job Analyzer converts free-form text into a title, seniority, required skills, preferred skills and missing information."
  },
  {
    number: "02",
    title: "Standardize freelancer profiles",
    detail: "Upload a CV PDF or paste profile text. The parser extracts skills, experience, domains, projects and evidence without inventing details."
  },
  {
    number: "03",
    title: "Score matches with code",
    detail: "The score is reproducible. Required skills, preferred skills, experience and evidence are evaluated by the matching engine."
  },
  {
    number: "04",
    title: "Close the skill gap",
    detail: "For lower scores, FitLance lists missing skills and turns them into a focused development roadmap."
  }
];

export default function HowItWorksPage() {
  return (
    <div className="app-frame">
      <SiteHeader />
      <main className="page-shell">
        <section className="how-hero">
          <span className="eyebrow-pill">The FitLance method</span>
          <h1>Useful recommendations need visible reasoning.</h1>
          <p>FitLance is an MVP focused on explainability: you always see what shaped a score and what a freelancer can do next.</p>
        </section>
        <section className="steps-list">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <div><h2>{step.title}</h2><p>{step.detail}</p></div>
            </article>
          ))}
        </section>
        <section className="how-callout">
          <div><span className="section-kicker">READY TO TRY IT?</span><h2>Start with one clear job brief.</h2></div>
          <div className="hero-actions"><Link className="button button-primary" href="/jobs/create">Post a Job</Link><Link className="button button-secondary" href="/freelancers/create">Create Profile</Link></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
