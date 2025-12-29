/**
 * Pauses execution for a given period of time and returns `true` after completion.
 *
 * @param {number} ms - The time to sleep in milliseconds.
 * @returns {Promise<boolean>} - A promise that resolves with `true` after the given time has passed.
 *
 * @example
 * const result = await sleep(1000); // Pauses for 1 second, result will be `true`
 */
export function sleep(ms: number): Promise<boolean> {
	return new Promise((resolve) => setTimeout(() => resolve(true), ms));
}
