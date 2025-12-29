import { describe, it, expect } from 'vitest';
import { removeDuplicateSpacesAndNormalizes } from '../../strings/strings.ts';

describe('removeDuplicateSpacesAndNormalizes', () => {
	it('should return an empty string when given an empty string', () => {
		expect(removeDuplicateSpacesAndNormalizes('')).toBe('');
	});

	it('should remove duplicate spaces and normalize the string', () => {
		expect(removeDuplicateSpacesAndNormalizes('aa bb cc  DD  EE ff')).toBe('aa bb cc DD EE ff');
	});

	it('should remove duplicate spaces and normalize the string', () => {
		expect(removeDuplicateSpacesAndNormalizes('Adawdawd  aaa')).toBe('Adawdawd aaa');
	});

	it('should remove duplicate spaces and normalize the string', () => {
		expect(removeDuplicateSpacesAndNormalizes('wqeqweqwe    dqwdqwdqwdqw')).toBe('wqeqweqwe dqwdqwdqwdqw');
	});

	it('should remove duplicate spaces and normalize the string', () => {
		expect(removeDuplicateSpacesAndNormalizes('AdwAAA BduhdqHHH  dqdqdqwd')).toBe('AdwAAA BduhdqHHH dqdqdqwd');
	});

	it('should remove leading and trailing spaces and normalize spacing', () => {
		expect(removeDuplicateSpacesAndNormalizes('  awdawda    daawdawdawd   w  ')).toBe(' awdawda daawdawdawd w ');
	});

	it('should remove duplicate spaces and normalize the string', () => {
		expect(removeDuplicateSpacesAndNormalizes('Addqwdqwd   dqdqdqd')).toBe('Addqwdqwd dqdqdqd');
	});
});
