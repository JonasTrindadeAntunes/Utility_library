import { describe, it, expect } from 'vitest';
import { nestedKeys } from '../../objects/objects.ts';

describe('nestedKeys', () => {
	it('should return keys from a flat object', () => {
		const obj = { name: 'Jonas', age: 30 };
		const result = nestedKeys(obj);
		expect(result).toEqual(['name', 'age']);
	});

	it('should return keys from a nested object', () => {
		const obj = {
			person: {
				name: 'Jonas',
				address: { city: 'Povoa de varzim', road: 'Penalves' },
				city: 'Povoa de varzim',
			},
			IBAN: 22334455,
			pw: 'test1',
		};
		const result = nestedKeys(obj);
		expect(result).toEqual(['person', 'name', 'address', 'city', 'road', 'city', 'IBAN', 'pw']);
	});

	it('should return keys from multiple levels of nesting', () => {
		const obj = {
			person: {
				name: 'Jonas',
				address: {
					city: 'Povoa de varzim',
					road: { name: 'Penalves', number: 123 },
				},
			},
			IBAN: 22334455,
		};
		const result = nestedKeys(obj);
		expect(result).toEqual(['person', 'name', 'address', 'city', 'road', 'name', 'number', 'IBAN']);
	});

	it('should return an empty array for an empty object', () => {
		const obj = {};
		const result = nestedKeys(obj);
		expect(result).toEqual([]);
	});

	it('should handle arrays and not traverse them', () => {
		const obj = { items: [{ id: 1 }, { id: 2 }] };
		const result = nestedKeys(obj);
		expect(result).toEqual(['items']);
	});
});
