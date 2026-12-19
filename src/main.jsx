import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://199f11f045b407a1a82d6b9dd0bd457a@o4510902012805120.ingest.us.sentry.io/4511181092356096",
  sendDefaultPii: true,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.browserProfilingIntegration(),
    Sentry.replayIntegration({
      maskAllText: false,
      blockAllMedia: true,
      sendDefaultPii: true,
    }),
    Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] }),
  ],
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  tracesSampleRate: 0.2,
  tracePropagationTargets: [
    "localhost",
    /^https:\/\/gabrielbolarinwa-aether-ui\.vercel\.app/,
  ],
  profileSessionSampleRate: 0.05,
  enableLogs: true,
});

createRoot(document.querySelector("body")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
