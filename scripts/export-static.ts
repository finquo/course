import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const src = "dist/server/prerendered-routes";
const dest = "dist/client";

if (!existsSync(src)) {
	console.error(`Missing ${src}. Run the build first.`);
	process.exit(1);
}

for (const name of readdirSync(src)) {
	if (!name.endsWith(".html")) continue;
	const from = join(src, name);
	cpSync(from, join(dest, name));
	if (name !== "index.html" && name !== "404.html") {
		const route = name.replace(/\.html$/, "");
		mkdirSync(join(dest, route), { recursive: true });
		cpSync(from, join(dest, route, "index.html"));
	}
}

console.log("Copied prerendered HTML into dist/client for static hosting.");
