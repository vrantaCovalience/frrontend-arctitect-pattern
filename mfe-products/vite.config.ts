import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "mfe_products",
      filename: "remoteEntry.js",
      remotes: {
        sharedDesignSystem: "http://localhost:5004/assets/remoteEntry.js",
      },
      exposes: {
        "./ProductList": "./src/pages/productListing/index.tsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5002,
  },
});
