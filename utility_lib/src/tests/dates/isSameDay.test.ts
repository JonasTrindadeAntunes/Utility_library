import { describe, it, expect } from 'vitest';
import { isSameDay } from '../../dates/dates';

describe('isSameDay', () => {
	// Tests for local time comparison
	describe('local time comparison', () => {
		it('should return true for same calendar day', () => {
			const date1 = new Date('2025-04-22T00:00:00');
			const date2 = new Date('2025-04-22T23:59:59');
			expect(isSameDay(date1, date2)).toBe(true);
		});

		it('should return false for different days', () => {
			const date1 = new Date('2025-04-22T23:59:59');
			const date2 = new Date('2025-04-23T00:00:00');
			expect(isSameDay(date1, date2)).toBe(false);
		});

		it('should return false for invalid dates', () => {
			const invalid = new Date('invalid');
			expect(isSameDay(invalid, new Date())).toBe(false);
		});

		it('should handle same timestamp', () => {
			const date = new Date('2025-04-22T12:00:00');
			expect(isSameDay(date, new Date(date))).toBe(true);
		});
	});

	// Tests for UTC time comparison
	describe('UTC time comparison', () => {
		it('should return true for same UTC day', () => {
			const date1 = new Date('2025-04-22T00:00:00Z');
			const date2 = new Date('2025-04-22T23:59:59Z');
			expect(isSameDay(date1, date2, true)).toBe(true);
		});

		it('should return false for different UTC days', () => {
			const date1 = new Date('2025-04-22T23:59:59Z');
			const date2 = new Date('2025-04-23T00:00:00Z');
			expect(isSameDay(date1, date2, true)).toBe(false);
		});

		it('should return false for invalid inputs', () => {
			const invalid = new Date('invalid');
			expect(isSameDay(invalid, new Date(), true)).toBe(false);
		});

		it('should handle exact same UTC timestamp', () => {
			const date = new Date('2025-04-22T14:00:00Z');
			expect(isSameDay(date, new Date(date), true)).toBe(true);
		});
	});
});
