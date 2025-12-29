import { describe, it, expect } from 'vitest';
import { formatDate } from '../../dates/dates';

describe('formatDate', () => {
	it('should format date as YYYY-MM-DD', () => {
		const date = new Date('2025-04-22T14:30:00');
		expect(formatDate(date, 'YYYY-MM-DD')).toBe('2025-04-22');
	});

	it('should format date as DD/MM/YYYY HH:mm', () => {
		const date = new Date('2025-04-22T14:30:00');
		expect(formatDate(date, 'DD/MM/YYYY HH:mm')).toBe('22/04/2025 14:30');
	});

	it('should format date as HH:mm:ss', () => {
		const date = new Date('2025-04-22T14:30:45');
		expect(formatDate(date, 'HH:mm:ss')).toBe('14:30:45');
	});

	it('should format date with timezone offset as YYYY-MM-DDTHH:mm:ssZ', () => {
		const date = new Date('2025-04-22T14:30:00Z'); // UTC
		expect(formatDate(date, 'YYYY-MM-DDTHH:mm:ssZ')).toBe('2025-04-22T15:30:00+01:00');
	});

	it('should format date with timezone offset as YYYY-MM-DDTHH:mm:ssZ for non-UTC time', () => {
		const date = new Date('2025-04-22T14:30:00+01:00'); // GMT+01:00
		expect(formatDate(date, 'YYYY-MM-DDTHH:mm:ssZ')).toBe('2025-04-22T14:30:00+01:00');
	});

	it('should return empty string for invalid date input', () => {
		const date = new Date('invalid-date');
		expect(formatDate(date, 'YYYY-MM-DD')).toBe('');
	});
});
