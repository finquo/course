import { z } from "zod";
import { COURSE_IDS } from "./course-ids";

/** Amounts in major units (rupees, dollars), keyed by ISO 4217 code. INR is required. */
const money = z
	.object({ INR: z.number().positive() })
	.catchall(z.number().positive());

/** Response of GET https://APP_DOMAIN/api/courses */
export const pricingSchema = z.object({
	courses: z.record(
		z.enum(COURSE_IDS),
		z.object({ amount: money, originalAmount: money }),
	),
	allowCoupons: z.boolean(),
	discounts: z.array(
		z.object({
			count: z.number().int().positive(),
			percentage: z.number().min(0).max(100),
		}),
	),
});

export type Pricing = z.infer<typeof pricingSchema>;
