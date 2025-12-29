import { describe, it, expect } from 'vitest';
import { nestedValue } from '../../objects/objects.ts';

describe('nestedValue', () => {
	const data = {
		user: {
			name: 'Jonas',
			address: {
				street: 'Rua Penalves',
				city: 'Povoa de Varzim',
			},
		},
	};

	it('retrieves top-level property', () => {
		const result = nestedValue<typeof data, string>(data, ['user', 'name']);
		expect(result).toBe('Jonas');
	});

	it('retrieves deeply nested property', () => {
		const result = nestedValue<typeof data, string>(data, ['user', 'address', 'street']);
		expect(result).toBe('Rua Penalves');
	});

	it('returns undefined for non-existent deep property', () => {
		const result = nestedValue<typeof data, string>(data, ['user', 'address', 'postalcode']);
		expect(result).toBeUndefined();
	});

	it('returns undefined for non-existent mid-path key', () => {
		const result = nestedValue<typeof data, any>(data, ['account', 'balance']);
		expect(result).toBeUndefined();
	});

	it('returns undefined for empty path', () => {
		const result = nestedValue<typeof data, any>(data, []);
		expect(result).toEqual({});
	});

	it('works with objects that have falsy values', () => {
		const obj = { a: { b: 0, c: false, d: '' } };
		expect(nestedValue<typeof obj, number>(obj, ['a', 'b'])).toBe(0);
		expect(nestedValue<typeof obj, boolean>(obj, ['a', 'c'])).toBe(false);
		expect(nestedValue<typeof obj, string>(obj, ['a', 'd'])).toBe('');
	});
});
