import { describe, it, expect } from 'vitest';
import { differenceBetweenDates } from '../../dates/dates.ts';

describe('differenceBetweenDates', () => {
	it('should return 4 for dates 2025-04-01 and 2025-04-05', () => {
		const date1 = new Date('2025-04-01');
		const date2 = new Date('2025-04-05');
		expect(differenceBetweenDates(date1, date2)).toBe(4);
	});

	it('should return 2 for dates 2025-04-10 and 2025-04-08', () => {
		const date1 = new Date('2025-04-10');
		const date2 = new Date('2025-04-08');
		expect(differenceBetweenDates(date1, date2)).toBe(2);
	});

	it('should return 0 for identical dates', () => {
		const date = new Date('2025-04-10');
		expect(differenceBetweenDates(date, date)).toBe(0);
	});

	it('should handle invalid dates and return 0', () => {
		const invalidDate = new Date('invalid-date');
		const validDate = new Date('2025-04-01');
		expect(differenceBetweenDates(invalidDate, validDate)).toBe(0);
	});

	it('should return 1 for dates that are less than 24h apart but on different calendar days', () => {
		const date1 = new Date('2025-04-01T23:59:59');
		const date2 = new Date('2025-04-02T00:00:01');
		expect(differenceBetweenDates(date1, date2)).toBe(1);
	});
});
