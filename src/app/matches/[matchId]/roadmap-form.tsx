"use client";

import { useActionState } from "react";
import { generateRoadmapAction, type MvpActionState } from "@/lib/mvp/actions";

const initialState: MvpActionState = {};

export function RoadmapForm({ matchId }: { matchId: string }) {
  const [state, formAction, pending] = useActionState(generateRoadmapAction, initialState);
  return (
    <form action={formAction} className="roadmap-action">
      <input type="hidden" name="matchId" value={matchId} />
      {state.error && <span className="form-error" role="alert">{state.error}</span>}
      <button className="button button-primary button-small" type="submit" disabled={pending}>{pending ? "Generating..." : "Generate roadmap"}</button>
    </form>
  );
}
