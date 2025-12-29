import { describe, expect, it } from 'vitest';
import { isPhoneNumberPT } from '../../general_utilities/isPhoneNumberPT.ts';

describe('isPhoneNumberPT', () => {
	// Valid mobile phone numbers
	it('should return true for valid Portuguese mobile number +351 912 345 678', () => {
		expect(isPhoneNumberPT('+351 912 345 678')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351 915 678 234', () => {
		expect(isPhoneNumberPT('00351 915 678 234')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number +351 922 345 678', () => {
		expect(isPhoneNumberPT('+351 922 345 678')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351 932 876 543', () => {
		expect(isPhoneNumberPT('00351 932 876 543')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number +351 968 234 567', () => {
		expect(isPhoneNumberPT('+351 968 234 567')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351 967 654 321', () => {
		expect(isPhoneNumberPT('00351 967 654 321')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number +351 923 111 222', () => {
		expect(isPhoneNumberPT('+351 923 111 222')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351 931 999 888', () => {
		expect(isPhoneNumberPT('00351 931 999 888')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number +351 926 555 444', () => {
		expect(isPhoneNumberPT('+351 926 555 444')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351 961 777 666', () => {
		expect(isPhoneNumberPT('00351 961 777 666')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number 00351-93-1234-567', () => {
		expect(isPhoneNumberPT('00351-93-1234-567')).toBe(true);
	});

	it('should return true for valid Portuguese mobile number +351 91-2345-678', () => {
		expect(isPhoneNumberPT('+351 91-2345-678')).toBe(true);
	});

	// Invalid mobile phone numbers
	it('should return false for invalid Portuguese mobile number 00351 96 34567 (only 8 digits)', () => {
		expect(isPhoneNumberPT('00351 96 34567')).toBe(false);
	});

	it('should return false for invalid Portuguese mobile number +351 9123456789 (10 digits instead of 9)', () => {
		expect(isPhoneNumberPT('+351 9123456789')).toBe(false);
	});

	it('should return false for invalid Portuguese mobile number +351 961 777 66a (contains a letter)', () => {
		expect(isPhoneNumberPT('+351 961 777 66a')).toBe(false);
	});

	// Valid landline phone numbers
	it('should return true for valid Portuguese landline number +351 252 64 53 83', () => {
		expect(isPhoneNumberPT('+351 252 64 53 83')).toBe(true);
	});

	it('should return true for valid Portuguese landline number +351 284 64 53 83', () => {
		expect(isPhoneNumberPT('+351 284 64 53 83')).toBe(true);
	});

	it('should return true for valid Portuguese landline number +351 251 64 53 83', () => {
		expect(isPhoneNumberPT('+351 251 64 53 83')).toBe(true);
	});

	it('should return true for valid Portuguese landline number +351 22 642 53 83', () => {
		expect(isPhoneNumberPT('+351 22 642 53 83')).toBe(true);
	});

	// Invalid landline phone numbers
	it('should return false for invalid Portuguese landline number +351 250 123 456 (non-existent prefix)', () => {
		expect(isPhoneNumberPT('+351 250 123 456')).toBe(false);
	});

	it('should return false for invalid Portuguese landline number +351 260 987 654 (non-existent prefix)', () => {
		expect(isPhoneNumberPT('+351 260 987 654')).toBe(false);
	});

	it('should return false for invalid Portuguese landline number +351 297 654 321 (non-existent prefix)', () => {
		expect(isPhoneNumberPT('+351 297 654 321')).toBe(false);
	});

	it('should return false for invalid Portuguese landline number +351 310 111 222 (non-existent prefix)', () => {
		expect(isPhoneNumberPT('+351 310 111 222')).toBe(false);
	});
});
