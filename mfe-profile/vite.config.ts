import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "mfe_profile",
      filename: "remoteEntry.js",
      remotes: {
        sharedDesignSystem: "http://localhost:5004/assets/remoteEntry.js",
      },
      exposes: {
        "./ProfileApp": "./src/App.tsx",
        "./UserProfile": "./src/components/UserProfile.tsx",
        "./EditProfile": "./src/components/EditProfile.tsx",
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
    port: 5003,
  },
});
