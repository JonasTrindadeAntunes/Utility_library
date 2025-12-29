import { describe, it, expect } from 'vitest';
import { camelCaseToSnakeCase } from '../../strings/strings.ts';

describe('camelCaseToSnakeCase', () => {
	it('should convert camelCase to snake_case', () => {
		expect(camelCaseToSnakeCase('numberOfPeople')).toBe('number_of_people');
	});

	it('should convert camelCase to SNAKE_CASE when toConst is true', () => {
		expect(camelCaseToSnakeCase('numberOfPeople', true)).toBe('NUMBER_OF_PEOPLE');
	});

	it('should return an empty string when given an empty string', () => {
		expect(camelCaseToSnakeCase('')).toBe('');
	});
});
