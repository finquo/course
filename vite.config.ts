import { varlockVitePlugin } from "@varlock/vite-integration";
// import { nitro } from "nitro/vite";
import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		varlockVitePlugin({}),
		vinext({
			prerender: true,
		}),
		// nitro({ preset: "vercel" }),
	],
});
