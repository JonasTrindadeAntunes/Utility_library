import { describe, it, expect } from 'vitest';
import { sleep } from '../../general_utilities/sleep.ts';

describe('sleep function', () => {
	it('should resolve after the specified time', async () => {
		const start = Date.now();
		await sleep(1000);
		const end = Date.now();

		expect(end - start).toBeGreaterThanOrEqual(1000);
	});

	it('should resolve with true after the sleep period', async () => {
		const result = await sleep(500);
		expect(result).toBe(true);
	});

	it('should resolve with true after a small sleep period (e.g., 0ms)', async () => {
		const result = await sleep(0);
		expect(result).toBe(true);
	});

	it('should handle large sleep periods correctly', async () => {
		const start = Date.now();
		await sleep(5000);
		const end = Date.now();
		expect(end - start).toBeGreaterThanOrEqual(5000);
	}, 10000);
});
