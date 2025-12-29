import { describe, it, expect } from 'vitest';
import { fileToBlob } from '../../files/files.ts';
import fs from 'fs';
import path from 'path';

describe('fileToBlob', () => {
	it('should convert a real text file to a Blob', async () => {
		const filePath = path.resolve(__dirname, 'test_big_data.txt');
		const content = fs.readFileSync(filePath, 'utf-8');

		const file = new File([content], 'test_big_data.txt', { type: 'text/plain' });

		const blob = fileToBlob(file);

		expect(blob).toBeInstanceOf(Blob);
		expect(blob.type).toBe('text/plain');

		const blobText = await blob.text();
		expect(blobText).toBe(content);
	});

	it('should convert a real JSON file to a Blob with the correct MIME type and content', async () => {
		const filePath = path.resolve(__dirname, 'test_big_data.json');
		const jsonContent = fs.readFileSync(filePath, 'utf-8');
		const parsedJson = JSON.parse(jsonContent);

		const file = new File([jsonContent], 'test_big_data.json', { type: 'application/json' });

		const blob = fileToBlob(file);

		expect(blob).toBeInstanceOf(Blob);
		expect(blob.type).toBe('application/json');

		const blobText = await blob.text();
		expect(JSON.parse(blobText)).toEqual(parsedJson);
	});
});
