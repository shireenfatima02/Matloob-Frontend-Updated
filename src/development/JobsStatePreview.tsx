import { useState } from "react";
import { PublicShell } from "../layouts/PublicShell";
import { JobsPage } from "../features/jobs/JobsPage";
import { JobDetailPage } from "../features/jobs/JobDetailPage";
import { SAMPLE_JOBS } from "./fixtures/jobs";

type JobsPreviewState = "loading" | "empty" | "error" | "not_found" | "closed";

export function JobsStatePreview() {
  const [activeState, setActiveState] = useState<JobsPreviewState>("loading");

  const states: { id: JobsPreviewState; label: string }[] = [
    { id: "loading", label: "Loading State (Skeleton)" },
    { id: "empty", label: "Empty State (No Results)" },
    { id: "error", label: "Error State (With Retry)" },
    { id: "not_found", label: "Job Not Found" },
    { id: "closed", label: "Closed / Expired Job" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Dev toolbar to easily toggle between states */}
      <div
        style={{
          background: "#1e1b4b",
          color: "#ffffff",
          padding: "10px 16px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 10,
          position: "sticky",
          top: 0,
          zIndex: 100,
          fontSize: 13,
        }}
      >
        <span style={{ fontWeight: 600, color: "#c7d2fe" }}>Preview State:</span>
        {states.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveState(s.id)}
            style={{
              padding: "5px 12px",
              borderRadius: 6,
              border: "none",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
              background: activeState === s.id ? "#6366f1" : "rgba(255,255,255,0.12)",
              color: "#ffffff",
              transition: "all 0.15s",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <PublicShell>
        {activeState === "loading" && <JobsPage visualState="loading" />}
        {activeState === "empty" && <JobsPage visualState="empty" />}
        {activeState === "error" && (
          <JobsPage
            visualState="error"
            onRetry={() => setActiveState("loading")}
          />
        )}
        {activeState === "not_found" && (
          <JobDetailPage visualState="not_found" />
        )}
        {activeState === "closed" && (
          <JobDetailPage
            job={SAMPLE_JOBS.find((j) => j.status === "closed") || SAMPLE_JOBS[7]}
            visualState="closed"
          />
        )}
      </PublicShell>
    </div>
  );
}
