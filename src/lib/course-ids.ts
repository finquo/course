// Kept apart from the zod schema so that zod stays out of the browser bundle.
import { ENV } from "varlock/env";

/** The app's course ids, in level order. Used as pricing keys and in payment links. */
export const COURSE_IDS = [
	ENV.LEVEL_1_ID,
	ENV.LEVEL_2_ID,
	ENV.LEVEL_3_ID,
] as const;

export type CourseId = (typeof COURSE_IDS)[number];

if (new Set(COURSE_IDS).size !== COURSE_IDS.length) {
	throw new Error("LEVEL_1_ID, LEVEL_2_ID and LEVEL_3_ID must be different.");
}
