import { describe, it, expect } from 'vitest';
import { isWeekend } from '../../dates/dates';

describe('isWeekend', () => {
	// Local time tests
	describe('Local time', () => {
		it('should return true for a Saturday', () => {
			const saturday = new Date('2025-04-19');
			expect(isWeekend(saturday)).toBe(true);
		});

		it('should return true for a Sunday', () => {
			const sunday = new Date('2025-04-20');
			expect(isWeekend(sunday)).toBe(true);
		});

		it('should return false for a weekday', () => {
			const monday = new Date('2025-04-21');
			expect(isWeekend(monday)).toBe(false);
		});

		it('should return false for invalid date', () => {
			expect(isWeekend(new Date('invalid-date'))).toBe(false);
		});

		it('should not throw on edge case midnight time', () => {
			const edgeCase = new Date('2025-04-20T00:00:00');
			expect(() => isWeekend(edgeCase)).not.toThrow();
		});
	});

	// UTC time tests
	describe('UTC time', () => {
		it('should return true for a Saturday in UTC', () => {
			const saturdayUTC = new Date('2025-04-19T00:00:00Z');
			expect(isWeekend(saturdayUTC, true)).toBe(true);
		});

		it('should return true for a Sunday in UTC', () => {
			const sundayUTC = new Date('2025-04-20T00:00:00Z');
			expect(isWeekend(sundayUTC, true)).toBe(true);
		});

		it('should return false for a Monday in UTC', () => {
			const mondayUTC = new Date('2025-04-21T00:00:00Z');
			expect(isWeekend(mondayUTC, true)).toBe(false);
		});

		it('should return false for invalid date', () => {
			expect(isWeekend(new Date('invalid-date'), true)).toBe(false);
		});

		it('should accurately handle time zone neutrality', () => {
			const ambiguousDate = new Date(Date.UTC(2025, 3, 19, 23, 59, 59)); // 2025-04-19T23:59:59Z
			expect(isWeekend(ambiguousDate, true)).toBe(true);
		});
	});
});
