import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import * as path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(import.meta.dirname, "./src") },
      {
        find: "@api",
        replacement: path.resolve(import.meta.dirname, "./src/api"),
      },
      {
        find: "@assets",
        replacement: path.resolve(import.meta.dirname, "./src/assets"),
      },
      {
        find: "@components",
        replacement: path.resolve(import.meta.dirname, "./src/components"),
      },
      {
        find: "@features",
        replacement: path.resolve(import.meta.dirname, "./src/features"),
      },
      {
        find: "@interfaces",
        replacement: path.resolve(import.meta.dirname, "./src/interfaces"),
      },
      {
        find: "@hooks",
        replacement: path.resolve(import.meta.dirname, "./src/hooks"),
      },
      {
        find: "@redux",
        replacement: path.resolve(import.meta.dirname, "./src/redux"),
      },
      {
        find: "@routes",
        replacement: path.resolve(import.meta.dirname, "./src/routes"),
      },
      {
        find: "@utilities",
        replacement: path.resolve(import.meta.dirname, "./src/utilities"),
      },
    ],
  },
});
