import { describe, it, expect } from 'vitest';
import { stringToTitleCase } from '../../strings/strings.ts';

describe('stringToTitleCase', () => {
	it('should convert a regular sentence to title case', () => {
		expect(stringToTitleCase('jonas fIlipe,trIndade antuNes!lives in povoa ')).toBe(
			'Jonas Filipe,Trindade Antunes!Lives In Povoa '
		);
	});

	it('should handle uppercase and extra spaces', () => {
		expect(stringToTitleCase('JONAS fIlipe,trIndade antuNes!          lives in povoa? ')).toBe(
			'Jonas Filipe,Trindade Antunes!          Lives In Povoa? '
		);
	});

	it('should return an empty string when input is empty', () => {
		expect(stringToTitleCase('')).toBe('');
	});

	it('should correctly capitalize a complex string with mixed characters', () => {
		expect(
			stringToTitleCase(
				'thIs is @a coMPleX! test-case_with 50 words: mixED letTers, numbers123, symBols*like#these, punctuations!?., AND random CapiTaliZations—lets SEE how it WORKS!! 2024 edition, testing-title_case_function correctly. spaces   between  words  should remain! '
			)
		).toBe(
			'This Is @A Complex! Test-Case_with 50 Words: Mixed Letters, Numbers123, Symbols*Like#These, Punctuations!?., And Random Capitalizations—Lets See How It Works!! 2024 Edition, Testing-Title_case_function Correctly. Spaces   Between  Words  Should Remain! '
		);
	});
});
