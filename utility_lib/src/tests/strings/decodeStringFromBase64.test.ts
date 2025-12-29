import { describe, it, expect } from 'vitest';
import { decodeStringFromBase64 } from '../../strings/strings.ts';

describe('decodeStringFromBase64', () => {
	it('should return an empty string when input is empty', () => {
		expect(decodeStringFromBase64('')).toBe('');
	});

	it('should decode "aGVsbG8gam9uYXM=" to "hello jonas"', () => {
		expect(decodeStringFromBase64('aGVsbG8gam9uYXM=')).toBe('hello jonas');
	});

	it('should decode "SmF2YVNjcmlwdA==" to "JavaScript"', () => {
		expect(decodeStringFromBase64('SmF2YVNjcmlwdA==')).toBe('JavaScript');
	});

	it('should decode "MTIzNDU=" to "12345"', () => {
		expect(decodeStringFromBase64('MTIzNDU=')).toBe('12345');
	});

	it('should decode "c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==" to "special chars: !@#$%^&*()"', () => {
		expect(decodeStringFromBase64('c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==')).toBe('special chars: !@#$%^&*()');
	});
});
