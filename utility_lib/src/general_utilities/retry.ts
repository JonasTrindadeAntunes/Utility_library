/**
 * Attempts to execute an asynchronous function and retries it if it fails, up to a specified number of times.
 *
 * @export
 * @async
 * @template {(...args: Parameters<T>) => Promise<any>} T - The async function type.
 * @param {T} fn - The async function to execute.
 * @param {Parameters<T>} args - The arguments to pass to the function.
 * @param {number} maxRetries - The maximum number of attempts before giving up.
 * @param {number} [retryCount=1] - The current retry attempt .
 * @returns {Promise<{ result: Awaited<ReturnType<T>>; attempt: number }>} - A promise that resolves with the function’s result, or rejects after max retries.
 *
 * Docs:
 * https://tusharf5.com/posts/type-safe-retry-function-in-typescript/
 *
 * @example
 * async function callAPI(arg1: string, arg2: number, arg3: { id: string }): Promise<{ data: Array<string> }> {
 *   if (Math.random() < 0.99) throw new Error('Fail');
 *   return { data: [`Received: ${arg1}`, `Just a useless number: ${arg2}`, `ID: ${arg3.id}`] };
 * }
 *
 * try {
 *   const { result, attempt } = await retry(
 *     callAPI,
 *     ['This will call the above function at most 1000 times if it fails continuously.', 2, { id: 'Just an ID' }],
 *     1000
 *   );
 *   console.log(`Success on attempt ${attempt}:`, result);
 * } catch (error) {
 *   console.log('Error after all retry attempts:', error);
 * }
 */
export async function retry<T extends (...args: Parameters<T>) => Promise<any>>(
	fn: T,
	args: Parameters<T>,
	maxRetries: number,
	retryCount: number = 1
): Promise<{ result: Awaited<ReturnType<T>>; attempt: number }> {
	try {
		const result = await fn(...args);
		return { result, attempt: retryCount };
	} catch (error) {
		if (retryCount < maxRetries) return retry(fn, args, maxRetries, retryCount + 1);

		throw error;
	}
}
