import { describe, it, expect } from 'vitest';
import { encodeStringToBase64 } from '../../strings/strings.ts';

describe('encodeStringToBase64', () => {
	it('should return an empty string when input is empty', () => {
		expect(encodeStringToBase64('')).toBe('');
	});

	it('should encode "hello jonas" to Base64', () => {
		expect(encodeStringToBase64('hello jonas')).toBe('aGVsbG8gam9uYXM=');
	});

	it('should encode "JavaScript" to Base64', () => {
		expect(encodeStringToBase64('JavaScript')).toBe('SmF2YVNjcmlwdA==');
	});

	it('should encode "12345" to Base64', () => {
		expect(encodeStringToBase64('12345')).toBe('MTIzNDU=');
	});

	it('should encode special characters correctly', () => {
		expect(encodeStringToBase64('special chars: !@#$%^&*()')).toBe('c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==');
	});
});
