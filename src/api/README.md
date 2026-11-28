# Account API integration

`client.ts` configures Axios using `VITE_API_BASE_URL`, browser credentials, explicit public/registration/access policies, parsed errors, runtime response validation and bounded access refresh. Tokens live only in `src/stores/session.ts`.

`auth.api.ts` contains register, email request/verify, phone save/verify, email/phone PATCH, exchange, current-account/progress reads and the supporting client refresh operation. Bodies and token policies are verified against the backend source. The phone verifier is `/auth/otp/phone/verify`, not the email verifier.

The live email-first sequence is blocked by `OtpService.request_email` requiring a saved phone. Do not work around this with dummy data or local OTP success. See [API_INTEGRATION_PLAN.md](D:/Moksha/Matloob/Codebase/frontend/API_INTEGRATION_PLAN.md#15-account-integration-implementation--11-september-2026).

Remaining login, recovery and onboarding modules will be added incrementally. Do not connect preserved preview fixtures to this client.
