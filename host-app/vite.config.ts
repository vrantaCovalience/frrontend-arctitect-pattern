import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      remotes: {
        remoteApp: "http://localhost:5001/assets/remoteEntry.js",
        mfeProducts: "http://localhost:5002/assets/remoteEntry.js",
        mfeProfile: "http://localhost:5003/assets/remoteEntry.js",
        sharedDesignSystem: "http://localhost:5004/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom", "react-router"],
    }),
  ],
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
