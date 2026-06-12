// Denne fila sørger for at live-oppdatering (HMR) fungerer i GitHub Codespaces.
// Du trenger ikke å tenke på den. :)
import { defineConfig } from "vite";

export default defineConfig({
  server: process.env.CODESPACES ? { hmr: { clientPort: 443 } } : {},
});
