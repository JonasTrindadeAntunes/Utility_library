import { countriesTin } from './isTINConfig.ts';

/**
 * Validates a Tax Identification Number (TIN) based on the country code.
 *
 * This function cleans the input TIN by removing spaces, dashes, and slashes as per
 * the country-specific rules and checks its length and format against the valid ones
 * defined in `countriesTin`.
 *
 * @export
 * @param {string} tin - The TIN to be validated.
 * @param {string} countryCode - The country code (ISO 3166-1 alpha-2 format, e.g: 'PT' referes to Portugal) used to validate the TIN.
 * @returns {boolean} - Returns `true` if the TIN is valid for the given country, otherwise `false`.
 */
export function isTIN(tin: string, countryCode: string): boolean {
	const countryTin = countriesTin.get(countryCode.toUpperCase());
	if (!countryTin) return false;

	let cleanedTin = tin;

	// Clean up input, regex removes spaces, dashes, slashes
	if (countryCode !== 'FI') cleanedTin = tin.replace(/[\s\-\/]/g, '');

	// Clean up input, regex removes spaces and slashes
	if (countryCode === 'FI') cleanedTin = tin.replace(/[\s\/]/g, '');

	const validLengths = Array.isArray(countryTin.length) ? countryTin.length : [countryTin.length];

	if (!validLengths.includes(cleanedTin.length)) {
		return false;
	}

	if (countryTin.regex && !countryTin.regex.test(cleanedTin)) {
		return false;
	}

	return true;
}
