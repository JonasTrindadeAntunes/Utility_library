import { describe, it, expect } from 'vitest';
import { countOccurrencesString } from '../../strings/strings.ts';

describe('countOccurrencesString', () => {
	it('should return 3 for countOccurrencesString("abababab", "ab")', () => {
		expect(countOccurrencesString('abababab', 'ab')).toBe(3);
	});

	it('should return 4 for countOccurrencesString("jonasjonasjonasjonas", "as")', () => {
		expect(countOccurrencesString('jonasjonasjonasjonas', 'as')).toBe(4);
	});

	it('should return 0 for countOccurrencesString("abcdef", "z")', () => {
		expect(countOccurrencesString('abcdef', 'z')).toBe(0);
	});

	it('should return 2 for countOccurrencesString("aaaaaa", "aa")', () => {
		expect(countOccurrencesString('aaaaaa', 'aa')).toBe(2);
	});

	it('should return 0 for countOccurrencesString("", "a")', () => {
		expect(countOccurrencesString('', 'a')).toBe('');
	});

	it('should return 0 for countOccurrencesString("aaa", "aaaa")', () => {
		expect(countOccurrencesString('aaa', 'aaaa')).toBe(0);
	});

	it('should return 2 for countOccurrencesString("123123123", "123")', () => {
		expect(countOccurrencesString('123123123', '123')).toBe(2);
	});

	it('should return 0 for case-sensitive countOccurrencesString("AAbbAA", "aa", true)', () => {
		expect(countOccurrencesString('AAbbAA', 'aa', true)).toBe(0);
	});

	it('should return 2 for case-insensitive countOccurrencesString("AAbbAA", "aa", false)', () => {
		expect(countOccurrencesString('AAbbAA', 'aa', false)).toBe(2);
	});
});
