// "Hacker" text scramble shared by the intro overlay and the header logo.
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?<>';

/** `target` with every character from index `locked` on replaced by noise. */
export function scramble(target: string, locked: number): string {
	let out = '';
	for (let i = 0; i < target.length; i++) {
		out += i < locked ? target[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
	}
	return out;
}
