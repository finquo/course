import { IconsSprite } from "./components/icons-sprite";
import { LandingPage } from "./components/landing-page";
import { COURSES, PRICE } from "./lib/constants";

const courseSchema = {
	"@context": "https://schema.org",
	"@graph": COURSES.map((c) => ({
		"@type": "Course",
		name: `Financial Literacy Level ${c.level}: ${c.title}`,
		description: `${c.blurb} For ${c.gradeLabel}.`,
		educationalLevel: c.gradeLabel,
		inLanguage: ["en", "ml"],
		provider: {
			"@type": "Organization",
			name: "FinQuo Versity And Edutech Private Limited",
		},
		offers: {
			"@type": "Offer",
			price: String(PRICE),
			priceCurrency: "INR",
			category: "Paid",
		},
		hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" },
	})),
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
			/>
			<IconsSprite />
			<LandingPage />
		</>
	);
}
