import { describe, it, expect } from 'vitest';
import { weekNumber } from '../../dates/dates.ts';

describe('weekNumber (Local time and ISO 8601)', () => {
	// Local time tests
	it('should return 1 for January 1, 2025 (local)', () => {
		const date = new Date('2025-01-01');
		expect(weekNumber(date, false)).toBe(1); // Local time
	});

	it('should return 53 for December 31, 2025 (local)', () => {
		const date = new Date('2025-12-31');
		expect(weekNumber(date, false)).toBe(53);
	});

	it('should return 2 for January 8, 2025 (local)', () => {
		const date = new Date('2025-01-08');
		expect(weekNumber(date, false)).toBe(2);
	});

	it('should return 0 for an invalid date (local)', () => {
		const date = new Date('invalid-date');
		expect(weekNumber(date, false)).toBe(0);
	});

	it('should return correct week number for a Sunday (local)', () => {
		const date = new Date('2025-01-05');
		expect(weekNumber(date, false)).toBe(1);
	});

	it('should return correct week number for mid-year (local)', () => {
		const date = new Date('2025-06-15');
		expect(weekNumber(date, false)).toBe(24);
	});

	it('should return correct week number for a leap year day (local)', () => {
		const date = new Date('2024-02-29');
		expect(weekNumber(date, false)).toBe(9);
	});

	// ISO 8601 tests
	it('should return 1 for January 1, 2025 (Wednesday, ISO)', () => {
		const date = new Date('2025-01-01');
		expect(weekNumber(date, true)).toBe(1); // ISO week
	});

	it('should return 52 for December 28, 2025 (Sunday, ISO)', () => {
		const date = new Date('2025-12-28');
		expect(weekNumber(date, true)).toBe(52);
	});

	it('should return 1 for December 31, 2025 (Wednesday, ISO)', () => {
		const date = new Date('2025-12-31');
		expect(weekNumber(date, true)).toBe(1);
	});

	it('should return 0 for an invalid date (ISO)', () => {
		const date = new Date('invalid-date');
		expect(weekNumber(date, true)).toBe(0);
	});

	it('should return correct ISO week number for leap year day (2024-02-29)', () => {
		const date = new Date('2024-02-29');
		expect(weekNumber(date, true)).toBe(9);
	});

	it('should return 53 for December 31, 2020 (Thursday, ISO)', () => {
		const date = new Date('2020-12-31');
		expect(weekNumber(date, true)).toBe(53);
	});

	it('should return 1 for January 4, 2021 (Monday, ISO)', () => {
		const date = new Date('2021-01-04');
		expect(weekNumber(date, true)).toBe(1);
	});

	it('should return 1, part of week 1 of 2020 (2019-12-30, ISO)', () => {
		const date = new Date('2019-12-30');
		expect(weekNumber(date, true)).toBe(1);
	});
});
