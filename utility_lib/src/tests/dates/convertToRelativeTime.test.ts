import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { convertToRelativeTime } from '../../dates/dates';

describe('convertToRelativeTime', () => {
	const fixedNow = new Date('2025-04-22T12:00:00');

	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(fixedNow);
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('should return "In the present" for a date equal to now', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T12:00:00'))).toBe('In the present');
	});

	it('should return "1 second ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T11:59:59'))).toBe('1 second ago');
	});

	it('should return "45 seconds ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T11:59:15'))).toBe('45 seconds ago');
	});

	it('should return "1 minute ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T11:59:00'))).toBe('1 minute ago');
	});

	it('should return "10 minutes ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T11:50:00'))).toBe('10 minutes ago');
	});

	it('should return "1 hour ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T11:00:00'))).toBe('1 hour ago');
	});

	it('should return "3 hours ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-22T09:00:00'))).toBe('3 hours ago');
	});

	it('should return "1 day ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-21T12:00:00'))).toBe('1 day ago');
	});

	it('should return "5 days ago"', () => {
		expect(convertToRelativeTime(new Date('2025-04-17T12:00:00'))).toBe('5 days ago');
	});

	it('should return "1 month ago"', () => {
		expect(convertToRelativeTime(new Date('2025-03-22T12:00:00'))).toBe('1 month ago');
	});

	it('should return "6 months ago"', () => {
		expect(convertToRelativeTime(new Date('2024-10-22T12:00:00'))).toBe('6 months ago');
	});

	it('should return "1 year ago"', () => {
		expect(convertToRelativeTime(new Date('2024-04-22T12:00:00'))).toBe('1 year ago');
	});

	it('should return "2 years ago"', () => {
		expect(convertToRelativeTime(new Date('2023-04-22T12:00:00'))).toBe('2 years ago');
	});

	it('should return empty string for invalid date', () => {
		expect(convertToRelativeTime(new Date('invalid-date'))).toBe('');
	});
});
