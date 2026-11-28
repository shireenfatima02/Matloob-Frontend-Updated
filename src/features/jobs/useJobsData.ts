import { useState, useCallback } from "react";
import type { Job } from "../../types/jobs";
import { SAMPLE_JOBS } from "../../development/fixtures/jobs";

/**
 * Data hook contract for public jobs (Stage 1: UI only).
 *
 * This hook serves as the single integration seam for later stages.
 * In Stage 1: Returns static view-model data from `src/development/fixtures/jobs.ts`
 * without making network requests or invoking backend endpoints.
 *
 * In Stage 2: Will connect to FastAPI `/jobs` read-only endpoint once the
 * backend jobs schema and permissions are approved.
 */
export interface UseJobsDataResult {
  jobs: Job[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useJobsData(initialJobs: Job[] = SAMPLE_JOBS): UseJobsDataResult {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(() => {
    // Stage 1 presentational simulation
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setJobs(initialJobs);
      setIsLoading(false);
    }, 250);
  }, [initialJobs]);

  return {
    jobs,
    isLoading,
    error,
    refetch,
  };
}
