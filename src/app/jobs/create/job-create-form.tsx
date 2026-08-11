"use client";

import { FormEvent, useState } from "react";

export function JobCreateForm() {
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAnalyzing(true);
    window.setTimeout(() => {
      setAnalyzed(true);
      setAnalyzing(false);
    }, 550);
  }

  return (
    <div className="form-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-card-heading">
          <span className="section-kicker">STEP 01</span>
          <h2>Describe the opportunity</h2>
          <p>Give the analyzer enough context to identify skills and missing information.</p>
        </div>
        <label>
          Job title
          <input name="title" placeholder="React E-commerce Developer" />
        </label>
        <label>
          Job description
          <textarea name="description" rows={8} placeholder="I need a developer to build an ecommerce website with React, APIs and a database..." />
        </label>
        <div className="form-grid-two">
          <label>
            Budget <span className="optional">optional</span>
            <input name="budget" placeholder="$800 - $1,200" />
          </label>
          <label>
            Deadline <span className="optional">optional</span>
            <input name="deadline" placeholder="4 weeks" />
          </label>
        </div>
        <label>
          Minimum experience <span className="optional">optional</span>
          <input name="experience" placeholder="2 years" />
        </label>
        <button className="button button-primary button-submit" type="submit" disabled={analyzing}>
          {analyzing ? "AI is analyzing..." : analyzed ? "Re-run AI analysis" : "Analyze with AI"}
        </button>
        {analyzing && <div className="loading-steps" aria-live="polite"><span>Understanding requirements</span><span>Extracting skills</span><span>Structuring job data</span></div>}
      </form>

      <aside className={`analysis-panel${analyzed ? " analysis-panel-ready" : ""}`}>
        <div className="analysis-panel-heading">
          <span className="section-kicker">AI ANALYSIS</span>
          <span className="analysis-status">{analyzed ? "Ready to review" : "Waiting for input"}</span>
        </div>
        {!analyzed ? (
          <div className="analysis-empty">
            <div className="empty-orb">AI</div>
            <h2>Your structured job appears here.</h2>
            <p>Run the demo analysis to preview normalized skills, seniority and missing information.</p>
          </div>
        ) : (
          <div className="analysis-result">
            <div className="analysis-result-title"><span>Normalized role</span><strong>Fullstack Developer</strong></div>
            <div className="analysis-detail-grid">
              <div><span>Domain</span><strong>E-commerce</strong></div>
              <div><span>Seniority</span><strong>Mid-level</strong></div>
              <div><span>Experience</span><strong>2+ years</strong></div>
              <div><span>Preferred</span><strong>Next.js, PostgreSQL</strong></div>
            </div>
            <div className="analysis-block">
              <span className="analysis-label">Required skills</span>
              <div className="chip-row"><span className="skill-chip skill-chip-good">React</span><span className="skill-chip skill-chip-good">TypeScript</span><span className="skill-chip skill-chip-good">Node.js</span><span className="skill-chip skill-chip-good">PostgreSQL</span></div>
            </div>
            <div className="analysis-block analysis-warning">
              <span className="analysis-label">Still missing</span>
              <p>Budget not specified. Deadline not specified. Backend technology unclear.</p>
            </div>
            <div className="analysis-actions"><button className="button button-secondary" type="button">Save Job</button><button className="button button-primary" type="button">Find Matching Freelancers</button></div>
          </div>
        )}
      </aside>
    </div>
  );
}
