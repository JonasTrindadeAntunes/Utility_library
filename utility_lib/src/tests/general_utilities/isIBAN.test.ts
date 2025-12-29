import { describe, it, expect } from 'vitest';
import { isIBAN } from '../../general_utilities/isIBAN.ts';

describe('isIBAN function', () => {
	it('should return true for valid Germany IBAN', () => {
		expect(isIBAN('DE44500105175407324931')).toBe(true);
	});

	it('should return false for incorrect check digits in Germany IBAN', () => {
		expect(isIBAN('DE99123456781234567890')).toBe(false);
	});

	it('should return true for valid France IBAN', () => {
		expect(isIBAN('FR7630006000011234567890189')).toBe(true);
	});

	it('should return false for invalid length France IBAN', () => {
		expect(isIBAN('FR12345678901234567890')).toBe(false);
	});

	it('should return true for valid Belgium IBAN', () => {
		expect(isIBAN('BE71096123456769')).toBe(true);
	});

	it('should return false for invalid length Belgium IBAN', () => {
		expect(isIBAN('BE12345678901234567890')).toBe(false);
	});

	it('should return true for valid Austria IBAN', () => {
		expect(isIBAN('AT611904300234573201')).toBe(true);
	});

	it('should return false for invalid length Austria IBAN', () => {
		expect(isIBAN('AT99999999999999999999')).toBe(false);
	});

	it('should return true for valid Denmark IBAN', () => {
		expect(isIBAN('DK5000400440116243')).toBe(true);
	});

	it('should return false for incorrect check digits in Denmark IBAN', () => {
		expect(isIBAN('DK5000400440116244')).toBe(false);
	});

	it('should return true for valid Ireland IBAN', () => {
		expect(isIBAN('IE29AIBK93115212345678')).toBe(true);
	});

	it('should return false for incorrect check digits in Ireland IBAN', () => {
		expect(isIBAN('IE00AIBK93115212345678')).toBe(false);
	});

	it('should return true for valid Portugal IBAN', () => {
		expect(isIBAN('PT50000201231234567890154')).toBe(true);
	});

	it('should return false for incorrect check digits in Portugal IBAN', () => {
		expect(isIBAN('PT12345678901234567890123')).toBe(false);
	});
});
