import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    // src/server.ts wraps the SSR handler so server errors keep their stack.
    // Every page is prerendered to static HTML at build time, so Cloudflare
    // serves plain files and no Worker code runs on a request.
    tanstackStart({
      server: { entry: "server" },
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true, failOnError: true },
      pages: [
        { path: "/" },
        { path: "/work" },
        // Served by Cloudflare for any URL that has no file (not_found_handling).
        { path: "/404", prerender: { outputPath: "/404.html" } },
      ],
    }),
    nitro(),
    viteReact(),
  ],
  resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"] },
});
