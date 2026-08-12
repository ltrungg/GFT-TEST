"use client";

import { useActionState } from "react";
import { createJobAction, type MvpActionState } from "@/lib/mvp/actions";
import { PendingSubmitButton } from "@/components/pending-submit-button";

const initialState: MvpActionState = {};

export function JobCreateForm() {
  const [state, formAction, pending] = useActionState(createJobAction, initialState);

  return (
    <div className="form-layout">
      <form className="form-card" action={formAction}>
        <div className="form-card-heading">
          <span className="section-kicker">STEP 01</span>
          <h2>Describe the opportunity</h2>
          <p>The server normalizes the brief, validates the structured result, persists the job and calculates matches.</p>
        </div>
        <label>
          Job title
          <input name="title" placeholder="Java Backend Developer" required />
        </label>
        <label>
          Job description
          <textarea name="description" rows={8} placeholder="Build Spring Boot services for a payment platform. We need Java, SQL, testing and Docker..." required />
        </label>
        <div className="form-grid-two">
          <label>
            Budget min <span className="optional">USD / month</span>
            <input name="budgetMin" type="number" min="0" placeholder="1200" />
          </label>
          <label>
            Budget max <span className="optional">USD / month</span>
            <input name="budgetMax" type="number" min="0" placeholder="2200" />
          </label>
        </div>
        <div className="form-grid-two">
          <label>
            Location <span className="optional">optional</span>
            <input name="location" placeholder="Ho Chi Minh City" />
          </label>
          <label>
            Work mode <span className="optional">optional</span>
            <input name="workMode" placeholder="Remote / Hybrid" />
          </label>
        </div>
        {state.error && <p className="form-error" role="alert">{state.error}</p>}
        <PendingSubmitButton
          className="button button-primary button-submit"
          idleLabel="Analyze, save and find matches"
          pendingLabel="Analyzing, matching and saving..."
        />
        {pending && <div className="loading-steps" aria-live="polite"><span>Normalizing IT requirements</span><span>Validating structured job data</span><span>Calculating deterministic matches</span></div>}
      </form>

      <aside className={`analysis-panel${pending ? " analysis-panel-ready" : ""}`}>
        <div className="analysis-panel-heading"><span className="section-kicker">MVP PIPELINE</span><span className="analysis-status">{pending ? "Working" : "Ready"}</span></div>
        <div className="analysis-empty">
          <div className="empty-orb">AI</div>
          <h2>Structured job + ranked profiles.</h2>
          <p>When the request succeeds, FitLance opens the persisted match ranking. If Gemini is unavailable, the deterministic fallback still produces a validated test result.</p>
        </div>
      </aside>
    </div>
  );
}
