import { varlockVitePlugin } from "@varlock/vite-integration";
import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [varlockVitePlugin(), vinext({ prerender: { routes: "*" } })],
});
