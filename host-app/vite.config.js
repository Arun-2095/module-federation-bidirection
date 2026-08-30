import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// HOST APP
// Exposes: ./ThemeContext -> a React context the remote can read from
// Consumes at RUNTIME: remote_app/Routes (registered dynamically in code,
// NOT listed in the `remotes` field below — see src/App.jsx)
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      filename: "remoteEntry.js",
      shareStrategy: "loaded-first",
      exposes: {
        "./ThemeContext": "./src/ThemeContext.jsx",
      },
      // Intentionally empty. We register remote_app at runtime instead of
      // declaring it here at build time.
      remotes: {},
      dts: false,
      shared: {
        react: { singleton: true, requiredVersion: false },
        "react-dom": { singleton: true, requiredVersion: false },
        "react-router-dom": { singleton: true, requiredVersion: false },
      },
    }),
  ],

  build: {
    target: "chrome89",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5000,
    cors: true,
  },
  preview: {
    port: 5000,
    cors: true,
  },
});
