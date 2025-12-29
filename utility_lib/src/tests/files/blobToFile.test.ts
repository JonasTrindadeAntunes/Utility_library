import { describe, it, expect } from 'vitest';
import { blobToFile } from '../../files/files.ts';
import fs from 'fs';
import path from 'path';

describe('blobToFile', () => {
	it('should convert a text Blob loaded from file into a File with the same content', async () => {
		const filePath = path.resolve(__dirname, 'test_big_data.txt');
		const content = fs.readFileSync(filePath, 'utf-8');
		const blob = new Blob([content], { type: 'text/plain' });

		const file = blobToFile(blob, 'test_big_data.txt');

		expect(file).toBeInstanceOf(File);
		expect(file.name).toBe('test_big_data.txt');
		expect(file.type).toBe('text/plain');

		const fileText = await file.text();
		expect(fileText).toBe(content);
	});

	it('should convert a JSON Blob to a File and retain its structured content', async () => {
		const filePath = path.resolve(__dirname, 'test_big_data.json');
		const jsonContent = fs.readFileSync(filePath, 'utf-8');
		const parsed = JSON.parse(jsonContent);

		const blob = new Blob([jsonContent], { type: 'application/json' });
		const file = blobToFile(blob, 'test_big_data.json');

		expect(file).toBeInstanceOf(File);
		expect(file.name).toBe('test_big_data.json');
		expect(file.type).toBe('application/json');

		const fileText = await file.text();
		expect(JSON.parse(fileText)).toEqual(parsed);
	});

	it('should convert a Blob to a File with correct name and type', () => {
		const content = 'Hello, world!';
		const blob = new Blob([content], { type: 'text/plain' });
		const fileName = 'greeting.txt';

		const file = blobToFile(blob, fileName);

		expect(file).toBeInstanceOf(File);
		expect(file.name).toBe(fileName);
		expect(file.type).toBe('text/plain');

		const now = Date.now();
		expect(file.lastModified).toBeGreaterThan(now - 1000);
		expect(file.lastModified).toBeLessThanOrEqual(now);
	});

	it('should retain the content of the original Blob', async () => {
		const text = 'Some file content';
		const blob = new Blob([text], { type: 'text/plain' });
		const file = blobToFile(blob, 'example.txt');

		const fileText = await file.text();
		expect(fileText).toBe(text);
	});
});
