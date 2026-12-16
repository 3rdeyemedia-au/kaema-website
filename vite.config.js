import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const folders = ["about", "our-success-model", "brand-partners", "contact-us", "privacy-policy", "terms-and-conditions"];

// base "/": the site must sit at the top of its domain or subdomain
export default defineConfig({
  base: "/", appType: "mpa", plugins: [react()],
  build: { rollupOptions: { input: ["index.html", "404.html", ...folders.map((f) => `${f}/index.html`)] } },
  server: { port: 5174, strictPort: true },
});
