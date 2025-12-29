import { describe, expect, it } from 'vitest';
import { isTIN } from '../../general_utilities/isTIN.ts';

describe('TIN validation tests', () => {
	// Portugal
	it('should return true for valid PT TIN', () => {
		expect(isTIN('257210946', 'PT')).toBe(true);
	});

	// Cyprus
	it('should return true for valid CY TIN', () => {
		expect(isTIN('12345678A', 'CY')).toBe(true);
		expect(isTIN('87654321B', 'CY')).toBe(true);
		expect(isTIN('12341234K', 'CY')).toBe(true);
	});

	it('should return false for invalid CY TIN', () => {
		expect(isTIN('123412349K', 'CY')).toBe(false); // too long (9 digits + 1 letter)
		expect(isTIN('123412349', 'CY')).toBe(false); // missing ending letter
		expect(isTIN('12345678a', 'CY')).toBe(false); // ends with lowercase letter
	});

	// Spain
	it('should return true for valid ES TIN', () => {
		expect(isTIN('K1234567A', 'ES')).toBe(true);
		expect(isTIN('12345678B', 'ES')).toBe(true);
		expect(isTIN('X7654321Z', 'ES')).toBe(true);
	});

	it('should return false for invalid ES TIN', () => {
		expect(isTIN('A1234567B', 'ES')).toBe(false); // starts with A, not in [KLMXYZ]
		expect(isTIN('1234567B', 'ES')).toBe(false); // only 7 digits before the letter
		expect(isTIN('Z12345678', 'ES')).toBe(false); // 8 digits after Z, no letter at the end
	});

	// Finland
	it('should return true for valid FI TIN', () => {
		expect(isTIN('131052-308T', 'FI')).toBe(true);
		expect(isTIN('010101+123A', 'FI')).toBe(true);
		expect(isTIN('120498A9999', 'FI')).toBe(true);
	});

	it('should return false for invalid FI TIN', () => {
		expect(isTIN('131052-308', 'FI')).toBe(false); // missing final letter/number
		expect(isTIN('131052#308T', 'FI')).toBe(false); // invalid separator (# not allowed)
		expect(isTIN('131052-308t', 'FI')).toBe(false); // lowercase letter at end (should be uppercase)
	});

	// France
	it('should return true for valid FR TIN', () => {
		expect(isTIN('0237242741721', 'FR')).toBe(true);
		expect(isTIN('1625720805023', 'FR')).toBe(true);
		expect(isTIN('2332164652712', 'FR')).toBe(true);
	});

	it('should return false for invalid FR TIN', () => {
		expect(isTIN('4123456789012', 'FR')).toBe(false); // starts with 4 (invalid)
		expect(isTIN('012345678901', 'FR')).toBe(false); // only 12 digits
		expect(isTIN('01234567890123', 'FR')).toBe(false); // 14 digits (too long)
	});

	// Ireland
	it('should return true for valid IE TIN', () => {
		expect(isTIN('1234567A', 'IE')).toBe(true);
		expect(isTIN('7654321BW', 'IE')).toBe(true);
		expect(isTIN('9876543Z', 'IE')).toBe(true);
	});

	it('should return false for invalid IE TIN', () => {
		expect(isTIN('123456A', 'IE')).toBe(false); // only 6 digits
		expect(isTIN('12345678AW', 'IE')).toBe(false); // 8 digits, too long
		expect(isTIN('1234567a', 'IE')).toBe(false); // lowercase letter
	});

	// Italy
	it('should return true for valid IT TIN', () => {
		expect(isTIN('MRTMTT91D08F205J', 'IT')).toBe(true);
		expect(isTIN('VRDLGI99C11F205Z', 'IT')).toBe(true);
		expect(isTIN('BNCLNZ72E45A123Y', 'IT')).toBe(true);
	});

	it('should return false for invalid IT TIN', () => {
		expect(isTIN('RSSMRA85M01H501', 'IT')).toBe(false); // only 15 characters
		expect(isTIN('rssmra85m01h501u', 'IT')).toBe(false); // lowercase letters
		expect(isTIN('ABCDE185M01H501U', 'IT')).toBe(false); // only 5 letters at start
	});

	// Latvia
	it('should return true for valid LV TIN', () => {
		expect(isTIN('01019912345', 'LV')).toBe(true);
		expect(isTIN('23071267890', 'LV')).toBe(true);
		expect(isTIN('31050554321', 'LV')).toBe(true);
	});

	it('should return false for invalid LV TIN', () => {
		expect(isTIN('32129912345', 'LV')).toBe(false); // invalid day (32nd day)
		expect(isTIN('0101991234', 'LV')).toBe(false); // too short (missing 5 digits)
		expect(isTIN('3105136789', 'LV')).toBe(false); // invalid month (14 is not a valid month)
	});

	// Malta
	it('should return true for valid MT TIN', () => {
		expect(isTIN('897525909', 'MT')).toBe(true);
		expect(isTIN('0169164P', 'MT')).toBe(true);
		expect(isTIN('5213150M', 'MT')).toBe(true);
	});

	it('should return false for invalid MT TIN', () => {
		expect(isTIN('1234567X', 'MT')).toBe(false); // invalid letter (X is not in the allowed set)
		expect(isTIN('12345678', 'MT')).toBe(false); // 8 digits, but doesnt follow the format (no letter)
		expect(isTIN('1234567890', 'MT')).toBe(false); // too long (10 digits, should be 9)
	});
});
