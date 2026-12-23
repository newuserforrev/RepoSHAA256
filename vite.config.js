import { defineConfig } from "vite";

const previewDomain = process.env.REVOLTE_PREVIEW_DOMAIN;

export default defineConfig({
  preview: {
    allowedHosts: previewDomain ? [`4173-${previewDomain}`] : [],
  },
});
