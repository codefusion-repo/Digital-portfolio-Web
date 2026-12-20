import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

const src = fileURLToPath(new URL("./src/", import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "REACT_APP_");
  return {
    resolve: {
      alias: [
        { find: /^(assets|components|containers|context|hocs|styles|redux)\//, replacement: src + "$1/" },
        { find: /^(App|AnimatedRoutes|store)$/, replacement: src + "$1" },
      ],
    },
    define: {
      "process.env.REACT_APP_API_URL": JSON.stringify(env.REACT_APP_API_URL || ""),
      "process.env.REACT_APP_TINYMCE_API_KEY": JSON.stringify(env.REACT_APP_TINYMCE_API_KEY || ""),
    },
    build: {
      outDir: "../server/static-dpw/generated",
      emptyOutDir: true,
      assetsDir: "static",
      license: { fileName: "static/third-party-licenses.txt" },
    },
  };
});
