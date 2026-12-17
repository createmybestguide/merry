import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Dev + preview: serve the card page for /card/<slug> (query string is kept).
 * In production the same job is done by the rewrite in vercel.json.
 */
function cardRoute(): Plugin {
  const rewrite = (req: { url?: string }) => {
    if (req.url && /^\/card\/[^?#]*/.test(req.url)) req.url = "/card.html" + (req.url.match(/\?.*$/)?.[0] ?? "");
  };
  return {
    name: "yuletide-card-route",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => (rewrite(req), next()));
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => (rewrite(req), next()));
    },
  };
}

// Two HTML entries, one static build (dist/): index.html = creator, card.html = card viewer.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), cardRoute()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        card: path.resolve(__dirname, "card.html"),
      },
    },
  },
});
