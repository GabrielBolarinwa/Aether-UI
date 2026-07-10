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
    Sentry.reactRouterV7BrowserTracingIntegration({
      useEffect: React.useEffect,
    }),
    Sentry.replayIntegration({
      maskAllText: false,
      blockAllMedia: false,
    }),
    Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] }),
  ],
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  tracesSampleRate: 1.0,
  tracePropagationTargets: [
    "localhost",
    /^https:\/\/gabrielbolarinwa-aether-ui\.vercel\.\/app/,
  ],
  profileSessionSampleRate: 1.0,
  enableLogs: true,
});

Sentry.metrics.count("button_click", 1);
Sentry.metrics.gauge("page_load_time", 150);
Sentry.metrics.distribution("response_time", 200);
createRoot(document.querySelector("body")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
