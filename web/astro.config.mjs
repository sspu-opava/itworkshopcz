import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

function designSystemDevCatalog() {
  return {
    name: "itworkshop-design-system-dev-catalog",
    hooks: {
      "astro:config:setup"({ command, injectRoute }) {
        if (command !== "dev") return;
        injectRoute({
          pattern: "/design-system/",
          entrypoint: new URL("./src/dev/design-system.astro", import.meta.url),
        });
        injectRoute({
          pattern: "/__design-system/[...asset]",
          entrypoint: new URL("./src/dev/assets/[...asset].js", import.meta.url),
        });
      },
    },
  };
}

export default defineConfig({
  output: "static",
  devToolbar: { enabled: false },
  integrations: [mdx(), designSystemDevCatalog()],
});
