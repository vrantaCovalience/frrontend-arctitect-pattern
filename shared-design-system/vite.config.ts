import federation from "@originjs/vite-plugin-federation";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "shared_design_system",
      filename: "remoteEntry.js",
      exposes: {
        "./Button": "./src/components/ui/button.tsx",
        "./Card": "./src/components/ui/card.tsx",
        "./Modal": "./src/components/Modal.tsx",
        "./LoadingSpinner": "./src/components/LoadingSpinner.tsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5004,
  },
});
