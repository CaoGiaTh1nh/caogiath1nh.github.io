const WORDS_PER_MINUTE = 200;

// Fenced code is dropped first — an exploit script or a base64 blob would
// otherwise bill every token as a word. Inline `code` stays; it is read.
export function readingTime(body: string): number {
	const prose = body.replace(/```[\s\S]*?```/g, ' ');
	const words = prose.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
