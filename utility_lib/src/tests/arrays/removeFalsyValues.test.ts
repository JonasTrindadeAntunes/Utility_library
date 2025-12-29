import { describe, it, expect } from 'vitest';
import { removeFalsyValues } from '../../arrays/arrays.ts';

describe('removeFalsyValues', () => {
	it('should remove all falsy values except true', () => {
		const input = [0, 1, true, false, 2, '', 3, null, undefined, NaN, 4];
		const result = removeFalsyValues(input);
		expect(result).toEqual([1, true, 2, 3, 4]);
	});

	it('should return an empty array when input is empty', () => {
		expect(removeFalsyValues([])).toEqual([]);
	});

	it('should remove all falsy values except true from a mixed array', () => {
		const input = [false, null, undefined, 0, '', NaN, true];
		expect(removeFalsyValues(input)).toEqual([true]);
	});

	it('should return only `true` when input is all falsy except true', () => {
		const input = [false, null, 0, '', NaN, undefined, true];
		const result = removeFalsyValues(input);
		expect(result).toEqual([true]);
	});
});
