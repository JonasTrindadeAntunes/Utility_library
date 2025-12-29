import { describe, it, expect } from 'vitest';
import { snakeCaseToCamelCase } from '../../strings/strings.ts';

describe('snakeCaseToCamelCase', () => {
	it('should convert snake_case to camelCase', () => {
		expect(snakeCaseToCamelCase('number_of_people')).toBe('numberOfPeople');
	});

	it('should convert snake_case to camelCase', () => {
		expect(snakeCaseToCamelCase('NUMBER_OF_PEOPLE')).toBe('numberOfPeople');
	});

	it('should return an empty string when given an empty string', () => {
		expect(snakeCaseToCamelCase('')).toBe('');
	});
});
