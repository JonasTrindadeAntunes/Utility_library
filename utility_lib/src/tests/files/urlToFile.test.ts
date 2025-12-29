// urlToFile.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { urlToFile } from '../../files/files.ts';

describe('urlToFile', () => {
	const fakeBlobData = new Blob(['Welcome to Mordor'], { type: 'text/plain' });

	beforeEach(() => {
		// Mock global fetch
		global.fetch = vi.fn();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('should return a File with correct name and type', async () => {
		vi.mocked(global.fetch).mockResolvedValueOnce({
			ok: true,
			blob: vi.fn().mockResolvedValue(fakeBlobData),
			status: 200,
			statusText: 'OK',
		} as any);

		const file = await urlToFile('https://example.com/file.txt', 'example.txt');

		expect(file).toBeInstanceOf(File);
		expect(file.name).toBe('example.txt');
		expect(file.type).toBe('text/plain');

		const text = await file.text();
		expect(text).toBe('Welcome to Mordor');
	});

	it('should override MIME type if provided', async () => {
		vi.mocked(global.fetch).mockResolvedValueOnce({
			ok: true,
			blob: vi.fn().mockResolvedValue(fakeBlobData),
			status: 200,
			statusText: 'OK',
		} as any);

		const file = await urlToFile('https://example.com/file.txt', 'custom.txt', 'application/json');

		expect(file.type).toBe('application/json');
	});

	it('should throw an error if fetch fails', async () => {
		vi.mocked(global.fetch).mockResolvedValueOnce({
			ok: false,
			status: 404,
			statusText: 'Not Found',
		} as any);

		await expect(urlToFile('https://example.com/missing.txt', 'missing.txt')).rejects.toThrow(
			'Failed to fetch file from URL: 404 Not Found'
		);
	});
});
