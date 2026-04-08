import { sentryVitePlugin } from "@sentry/vite-plugin";
import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    sentryVitePlugin({
      org: "gabriel-bolarinwa",
      project: "aether-ui"
    })
  ],

  build: {
    sourcemap: true
  }
});
