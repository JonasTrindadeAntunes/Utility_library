import { describe, it, expect } from 'vitest';
import { daysInMonth } from '../../dates/dates';

describe('daysInMonth', () => {
	it('should return 31 for January', () => {
		expect(daysInMonth(2025, 1)).toBe(31);
	});

	it('should return 28 for February in non-leap year', () => {
		expect(daysInMonth(2025, 2)).toBe(28);
	});

	it('should return 29 for February in leap year', () => {
		expect(daysInMonth(2024, 2)).toBe(29);
	});

	it('should return 30 for April', () => {
		expect(daysInMonth(2025, 4)).toBe(30);
	});

	it('should return 31 for December', () => {
		expect(daysInMonth(2025, 12)).toBe(31);
	});

	it('should return 0 for invalid month', () => {
		expect(daysInMonth(2025, 13)).toBe(0);
		expect(daysInMonth(2025, 0)).toBe(0);
	});

	it('should return 0 for negative year', () => {
		expect(daysInMonth(-100, 5)).toBe(0);
	});

	it('should return 0 for non-integer input', () => {
		expect(daysInMonth(2025, NaN)).toBe(0);
		expect(daysInMonth(NaN, 3)).toBe(0);
	});
});
