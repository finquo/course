/** Origin of the app for a host such as "app.finquo.ai". Plain http only for localhost. */
export const appOrigin = (host: string) =>
	`${host.startsWith("localhost") ? "http" : "https"}://${host}`;
