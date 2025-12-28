// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
var vite_config_default = defineConfig({
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: true
      }
    }),
    TanStackRouterVite(),
    react()
  ],
  build: {
    outDir: "../.output/public",
    emptyOutDir: true
  }
});
export {
  vite_config_default as default
};
