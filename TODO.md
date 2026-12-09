# After the front end is working

- [X] In `resume-reviewer-frontend/src/app/pages/review/types/feedbackInterface.ts`, narrow `matchType` from `string` to `'explicitMatch' | 'implicitStrong' | 'implicitWeak' | 'none'` so TypeScript can catch typos in the `countMatches()` switch cases.
- [X] Decide how the review API should pass error codes to the frontend. Show a specific retry message when Gemini is busy and a generic fallback for unexpected errors. Keep the pasted resume and job description so users can retry.

## After error messages and the request timeout are in place

### Portfolio demo

- [X] Add a **Try a sample review** option using the fictional résumé and job description. Use the existing `setSampleOutput()` fixture and label the feedback as pre-generated.
- [ ] Publish over HTTPS and configure Angular's `index.html` fallback so `/review` opens directly and survives a refresh.
- [ ] Smoke-test the public link in a private browser window. Open `/review` directly, refresh it, and run the sample review.

### If enabling live reviews

- [ ] Replace the frontend's hard-coded `localhost` URL with `/api/review` if serving both parts on the same origin. Make the backend read the host's `PORT`, add production build and start commands, and verify that a clean backend install includes `@google/genai`.
- [ ] Store `GEMINI_API_KEY` as a server-side hosting secret. Rate-limit `POST /api/review`, cap input length, and set an app-level usage cap if billing is enabled.
- [ ] Use fictional sample data with unpaid Gemini. Before accepting real résumés, verify the Gemini data-handling terms for the chosen setup, tell users before submission that their text is sent to Gemini, and keep raw résumé and job description text out of logs.
