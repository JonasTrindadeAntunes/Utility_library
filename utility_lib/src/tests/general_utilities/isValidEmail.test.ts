import { describe, it, expect } from 'vitest';
import { isValidEmail } from '../../general_utilities/isValidEmail.ts';

describe('isValidEmail', () => {
	it('should return true for valid email addresses', () => {
		expect(isValidEmail('test@example.com')).toBe(true);
		expect(isValidEmail('user.name+tag+sorting@example.com')).toBe(true);
		expect(isValidEmail('user_name@example.co.uk')).toBe(true);
		expect(isValidEmail('user-name@sub.domain.com')).toBe(true);
		expect(isValidEmail('x@y.io')).toBe(true);
	});

	it('should return false for invalid email addresses', () => {
		expect(isValidEmail('plainaddress')).toBe(false);
		expect(isValidEmail('@missing-local.org')).toBe(false);
		expect(isValidEmail('username@.com')).toBe(false);
		expect(isValidEmail('username@.com.')).toBe(false);
		expect(isValidEmail('username@-example.com')).toBe(false);
		expect(isValidEmail('username@example..com')).toBe(false);
		expect(isValidEmail('a'.repeat(65) + '@example.com')).toBe(false); // local part too long
		expect(isValidEmail('test@' + 'a'.repeat(250) + '.com')).toBe(false); // domain too long
	});

	it('should handle edge cases', () => {
		expect(isValidEmail('')).toBe(false);
		expect(isValidEmail(' ')).toBe(false);
	});
});
