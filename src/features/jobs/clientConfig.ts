/**
 * Client Decision Configurations (Stage 1)
 *
 * Each decision is isolated to a single constant with confirmed defaults:
 * 1. Is pay visible to logged-out visitors? Default: yes.
 * 2. Do logged-out visitors see every open job, or only the latest N? Default: all.
 * 3. Splash on every app open or once per session? Default: once per session.
 * 4. Exact venue before selection? Default: hidden.
 */
export const CLIENT_CONFIG = {
  /** 1. Is pay visible to logged-out visitors? Default: true (visible) */
  SHOW_PAY_LOGGED_OUT: true,

  /** 2. Do logged-out visitors see every open job (null), or only the latest N? Default: null (all) */
  JOB_VISIBILITY_LIMIT: null as number | null,

  /** Optional teaser box: "N more jobs are waiting, create an account to see them all". Default: false (off) */
  SHOW_LOCKED_JOBS_TEASER: false,

  /** 3. Splash frequency: "session" (once per browser session) or "always". Default: "session" */
  SPLASH_FREQUENCY: "session" as "session" | "always",

  /** 4. Exact venue before selection: true (hidden until selection) or false (shown). Default: true */
  HIDE_EXACT_VENUE_BEFORE_SELECTION: true,
} as const;
