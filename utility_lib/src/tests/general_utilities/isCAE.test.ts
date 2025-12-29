import { describe, it, expect } from 'vitest';
import { isCAE } from '../../general_utilities/isCAE.ts';

describe('isCae', () => {
	it('returns true for valid 5-digit string', () => {
		expect(isCAE('12345')).toBe(true);
	});

	it('returns true for valid 5-digit number', () => {
		expect(isCAE(67890)).toBe(true);
	});

	it('returns false for string with less than 5 digits', () => {
		expect(isCAE('1234')).toBe(false);
	});

	it('returns false for string with more than 5 digits', () => {
		expect(isCAE('123456')).toBe(false);
	});

	it('returns false for non-numeric string', () => {
		expect(isCAE('abcde')).toBe(false);
	});

	it('returns false for number with less than 5 digits', () => {
		expect(isCAE(123)).toBe(false);
	});

	it('returns false for number with more than 5 digits', () => {
		expect(isCAE(123456)).toBe(false);
	});

	it('returns false for mixed alphanumeric string', () => {
		expect(isCAE('12a45')).toBe(false);
	});
});
