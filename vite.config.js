import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    {
      name: "treat-js-files-as-jsx",
      enforce: "pre",
      async transform(code, id) {
        if (!/src[\\/].*\.js$/.test(id)) return null;
        return transformWithOxc(code, id, {
          lang: "jsx",
        });
      },
    },
    react(),
  ],
  optimizeDeps: {
    rolldownOptions: {
      resolve: {
        extensions: [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json"],
      },
    },
  },
});