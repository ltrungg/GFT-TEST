"use client";

import { ChangeEvent, useActionState, useState } from "react";
import { createFreelancerAction, type MvpActionState } from "@/lib/mvp/actions";
import { PendingSubmitButton } from "@/components/pending-submit-button";

type InputMode = "upload" | "paste";
const initialState: MvpActionState = {};

export function FreelancerCreateForm() {
  const [mode, setMode] = useState<InputMode>("upload");
  const [fileName, setFileName] = useState("");
  const [state, formAction, pending] = useActionState(createFreelancerAction, initialState);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name ?? "");
  }

  return (
    <div className="form-layout">
      <form className="form-card" action={formAction} encType="multipart/form-data">
        <div className="form-card-heading">
          <span className="section-kicker">STEP 01</span>
          <h2>Bring your experience</h2>
          <p>Use a text-based PDF CV or paste profile text. The source remains the authority.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Profile input mode">
          <button className={mode === "upload" ? "tab tab-active" : "tab"} onClick={() => setMode("upload")} type="button" role="tab" aria-selected={mode === "upload"}>Upload CV</button>
          <button className={mode === "paste" ? "tab tab-active" : "tab"} onClick={() => setMode("paste")} type="button" role="tab" aria-selected={mode === "paste"}>Paste profile text</button>
        </div>
        {mode === "upload" ? (
          <label className="dropzone">
            <span className="upload-orb">PDF</span>
            <strong>{fileName || "Upload your CV"}</strong>
            <span>PDF only - maximum 5 MB</span>
            <input name="cv" type="file" accept="application/pdf,.pdf" onChange={handleFileChange} />
          </label>
        ) : (
          <label>
            Profile text
            <textarea name="profileText" rows={10} placeholder="Name: Nguyen Minh Anh\nFrontend Developer with 3 years of experience in React and TypeScript..." />
          </label>
        )}
        <p className="form-hint">The API validates extracted JSON before saving it. No portfolio crawling is performed.</p>
        {state.error && <p className="form-error" role="alert">{state.error}</p>}
        <PendingSubmitButton
          className="button button-primary button-submit"
          idleLabel="Analyze and save profile"
          pendingLabel="Reading, analyzing and saving..."
        />
        {pending && <div className="loading-steps" aria-live="polite"><span>Reading source content</span><span>Extracting skill evidence</span><span>Validating profile JSON</span></div>}
      </form>

      <aside className={`analysis-panel${pending ? " analysis-panel-ready" : ""}`}>
        <div className="analysis-panel-heading"><span className="section-kicker">MVP PIPELINE</span><span className="analysis-status">{pending ? "Working" : "Ready"}</span></div>
        <div className="analysis-empty">
          <div className="empty-orb">CV</div>
          <h2>Your standardized profile appears here.</h2>
          <p>After saving, the directory shows normalized title, skills, evidence, completeness and availability for comparison.</p>
        </div>
      </aside>
    </div>
  );
}
