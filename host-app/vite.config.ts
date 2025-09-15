import federation from "@originjs/vite-plugin-federation";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "host_app",
      remotes: {
        mfeProducts: "http://localhost:5002/assets/remoteEntry.js",
        mfeProfile: "http://localhost:5003/assets/remoteEntry.js",
        sharedDesignSystem: "http://localhost:5004/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom", "react-router"],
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
    port: 5000,
  },
});
