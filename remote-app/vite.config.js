import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// REMOTE APP
// Exposes: ./Routes  -> a react-router route tree the host will mount
// Consumes at RUNTIME: host_app/ThemeContext (registered dynamically in code,
// NOT listed in the `remotes` field below — see src/pages/Home.jsx)
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Routes": "./src/routes.jsx",
      },
      // Intentionally empty. We register the host remote at runtime instead
      // of declaring it here at build time.
      shareStrategy: "loaded-first",
      dts: false,
      remotes: {
        host_app: {
          entry: "http://localhost:5000/remoteEntry.js",
          type: "module",
        },
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: false,
          import: false,
          suppressMissingImportWarning: true,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: false,
          import: false,
          suppressMissingImportWarning: true,
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: false,
          import: false,
          suppressMissingImportWarning: true,
        },
      },
    }),
  ],
  build: {
    target: "chrome89",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5001,
    cors: true,
  },
  preview: {
    port: 5001,
    cors: true,
  },
});
