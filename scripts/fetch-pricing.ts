// Build-time step: downloads prices from the app into src/data.json.
// An existing src/data.json is used as it is (delete it to fetch again).
// Either way, invalid prices stop the build.
import "varlock/auto-load";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { ENV } from "varlock/env";
import { z } from "zod";
import { appOrigin } from "@/lib/app-url";
import { pricingSchema } from "@/lib/pricing-schema";

const file = "src/data.json";
const url = `${appOrigin(ENV.APP_DOMAIN)}/api/courses`;
const useFile = existsSync(file);

function fail(reason: string): never {
	console.error(`Could not get prices from ${useFile ? file : url}\n${reason}`);
	process.exit(1);
}

async function download() {
	const res = await fetch(url, { signal: AbortSignal.timeout(15_000) }).catch(
		(error) => fail(String(error)),
	);
	if (!res.ok) fail(`HTTP ${res.status}`);
	return res.json().catch(() => fail("The response is not JSON."));
}

function readLocal(): unknown {
	try {
		return JSON.parse(readFileSync(file, "utf8"));
	} catch (error) {
		return fail(String(error));
	}
}

const result = pricingSchema.safeParse(
	useFile ? readLocal() : await download(),
);
if (!result.success) fail(z.prettifyError(result.error));

if (useFile) {
	console.log(`Using ${file}; delete it to fetch from ${url}`);
} else {
	writeFileSync(file, `${JSON.stringify(result.data, null, "\t")}\n`);
	console.log(`Fetched prices from ${url}`);
}
