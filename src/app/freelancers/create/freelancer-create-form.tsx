"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type InputMode = "upload" | "paste";

export function FreelancerCreateForm() {
  const [mode, setMode] = useState<InputMode>("upload");
  const [fileName, setFileName] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name ?? "");
  }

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
          <h2>Bring your experience</h2>
          <p>Use a PDF CV or paste profile text. The source remains the authority.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Profile input mode">
          <button className={mode === "upload" ? "tab tab-active" : "tab"} onClick={() => setMode("upload")} type="button" role="tab" aria-selected={mode === "upload"}>Upload CV</button>
          <button className={mode === "paste" ? "tab tab-active" : "tab"} onClick={() => setMode("paste")} type="button" role="tab" aria-selected={mode === "paste"}>Paste profile text</button>
        </div>
        {mode === "upload" ? (
          <label className="dropzone">
            <span className="upload-orb">PDF</span>
            <strong>{fileName || "Upload your CV"}</strong>
            <span>PDF only - drag and drop or click</span>
            <input type="file" accept="application/pdf,.pdf" onChange={handleFileChange} />
          </label>
        ) : (
          <label>
            Profile text
            <textarea rows={10} placeholder="Frontend developer with experience building..." />
          </label>
        )}
        <label>
          Portfolio URL <span className="optional">optional</span>
          <input name="portfolio" placeholder="https://..." />
        </label>
        <p className="form-hint">Portfolio crawling is not part of this MVP.</p>
        <button className="button button-primary button-submit" type="submit" disabled={analyzing}>
          {analyzing ? "AI is analyzing..." : analyzed ? "Re-run profile analysis" : "Analyze Profile with AI"}
        </button>
        {analyzing && <div className="loading-steps" aria-live="polite"><span>Reading source content</span><span>Extracting evidence</span><span>Structuring profile data</span></div>}
      </form>

      <aside className={`analysis-panel${analyzed ? " analysis-panel-ready" : ""}`}>
        <div className="analysis-panel-heading">
          <span className="section-kicker">AI PROFILE ANALYSIS</span>
          <span className="analysis-status">{analyzed ? "Ready to review" : "Waiting for CV"}</span>
        </div>
        {!analyzed ? (
          <div className="analysis-empty">
            <div className="empty-orb">CV</div>
            <h2>Your standardized profile appears here.</h2>
            <p>Run the demo analysis to preview skills, project evidence and profile completeness.</p>
          </div>
        ) : (
          <div className="analysis-result">
            <div className="profile-result-heading"><div className="avatar avatar-large">MA</div><div><strong>Nguyen Minh Anh</strong><span>Frontend Developer - 2.5 years</span></div></div>
            <div className="analysis-detail-grid"><div><span>Professional title</span><strong>Frontend Developer</strong></div><div><span>Experience</span><strong>2.5 years</strong></div><div><span>Domains</span><strong>E-commerce, SaaS</strong></div><div><span>Completeness</span><strong>92%</strong></div></div>
            <div className="analysis-block"><span className="analysis-label">Extracted skills</span><div className="chip-row"><span className="skill-chip skill-chip-good">React</span><span className="skill-chip skill-chip-good">Next.js</span><span className="skill-chip skill-chip-good">JavaScript</span><span className="skill-chip skill-chip-good">TypeScript</span><span className="skill-chip">Tailwind CSS</span></div></div>
            <div className="analysis-block"><span className="analysis-label">Evidence found</span><p>Built a booking dashboard and maintained typed frontend modules.</p></div>
            <div className="analysis-block"><span className="analysis-label">Projects</span><p>Online Store - React, Next.js, Stripe<br />Admin Dashboard - React, REST API</p></div>
            <div className="analysis-block analysis-warning"><span className="analysis-label">Missing information</span><p>English proficiency and deployment experience.</p></div>
            <div className="analysis-actions"><button className="button button-secondary" type="button">Save Profile</button><button className="button button-primary" type="button">Match Against Job</button></div>
          </div>
        )}
      </aside>
    </div>
  );
}
