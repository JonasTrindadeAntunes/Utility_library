import { describe, it, expect } from 'vitest';
import { replaceAllOcurrencesInString } from '../../strings/strings.ts';

describe('replaceAllOcurrencesInString', () => {
	it('should replace "ab" with "xt" in "abababab"', () => {
		expect(replaceAllOcurrencesInString('abababab', 'ab', 'xt')).toBe('xtxtxtxt');
	});

	it('should replace "as" with "AS" in "jonasjonasjonasjonas"', () => {
		expect(replaceAllOcurrencesInString('jonasjonasjonasjonas', 'as', 'AS')).toBe('jonASjonASjonASjonAS');
	});

	it('should return the same string if "z" is not found in "abcdef"', () => {
		expect(replaceAllOcurrencesInString('abcdef', 'z', 'ZT')).toBe('abcdef');
	});

	it('should replace "aa" with "xx" in "aaaaaaa"', () => {
		expect(replaceAllOcurrencesInString('aaaaaaa', 'aa', 'xx')).toBe('xxxxxxa');
	});

	it('should return an empty string when replacing in an empty string', () => {
		expect(replaceAllOcurrencesInString('', 'a', 'aaaa')).toBe('');
	});

	it('should return an empty string when substring is longer than the text', () => {
		expect(replaceAllOcurrencesInString('aaa', 'aaaa', 'ddd')).toBe('');
	});

	it('should replace "123" with "kk" in "123123155"', () => {
		expect(replaceAllOcurrencesInString('123123155', '123', 'kk')).toBe('kkkk155');
	});

	it('should return the same string when case-sensitive, string "AAbbAA", substringSearch "aa" and substringReplace "DD" ', () => {
		expect(replaceAllOcurrencesInString('AAbbAA', 'aa', 'DD', true)).toBe('AAbbAA');
	});

	it('should replace "aa" with "DD" in "AAbbAA" when case-insensitive search is false', () => {
		expect(replaceAllOcurrencesInString('AAbbAA', 'aa', 'DD', false)).toBe('DDbbDD');
	});
});
