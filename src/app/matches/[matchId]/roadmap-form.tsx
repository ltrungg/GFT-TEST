"use client";

import { useActionState } from "react";
import { generateRoadmapAction, type MvpActionState } from "@/lib/mvp/actions";
import { PendingSubmitButton } from "@/components/pending-submit-button";

const initialState: MvpActionState = {};

export function RoadmapForm({ matchId }: { matchId: string }) {
  const [state, formAction] = useActionState(generateRoadmapAction, initialState);
  return (
    <form action={formAction} className="roadmap-action">
      <input type="hidden" name="matchId" value={matchId} />
      {state.error && <span className="form-error" role="alert">{state.error}</span>}
      <PendingSubmitButton
        className="button button-primary button-small"
        idleLabel="Generate roadmap"
        pendingLabel="Generating..."
      />
    </form>
  );
}
