import { euCountryIbanLengths, ibanLetterToValue } from './isIBANConfig.ts';

/**
 * Validates whether a given string is a valid IBAN (International Bank Account Number).
 * The function follows these steps, respecting the algorithm to validate IBANs:
 * 	1. Checks if the IBAN length matches the expected length for the given country.
 * 	2. Moves the first four characters to the end of the string.
 * 	3. Replaces each letter with its corresponding numeric value (A = 10, B = 11, ..., Z = 35).
 * 	4. Interpret the string as a decimal integer and compute the remainder of that number on division by 97
 * 	5. If the remainder is 1, the IBAN is valid.
 *
 * Docs: https://www.bportugal.pt/page/iban => Algorithm to validate IBANs
 *
 * Docs: https://www.iban.com/structure => List of rules for IBANs in each country in EU
 *
 * @export
 * @param {string} stringIban -The IBAN string to validate.
 * @returns {boolean} - Returns `true` if the IBAN is valid, otherwise `false`.
 *
 * @example
 *
 * isIBAN("DE44500105175407324931"); // => true (Valid Germany IBAN)
 * isIBAN("DE99123456781234567890"); // => false (Incorrect Check Digits)
 * isIBAN("FR7630006000011234567890189"); // => true (Valid France IBAN)
 * isIBAN("FR12345678901234567890"); // => false (Invalid Length)
 *
 */
export function isIBAN(stringIban: string): boolean {
	if (stringIban.length === 0) return false;

	const countryCode = stringIban.slice(0, 2);

	if (!euCountryIbanLengths.has(countryCode)) return false;
	if (!(euCountryIbanLengths.get(countryCode) === stringIban.length)) return false;

	const ibanFirstFourChar = stringIban.slice(0, 4);
	const removeFirstFourChar = stringIban.slice(4, stringIban.length);
	const shiftIbanFirstFourChar = removeFirstFourChar.concat(ibanFirstFourChar);

	const formatedIban = shiftIbanFirstFourChar.replace(/[A-Z]/g, (char) => {
		const value = ibanLetterToValue.get(char);

		if (value !== undefined) return value;
		else return '-';
	});

	if (formatedIban.includes('-')) return false;

	const parsedBigInt = BigInt(formatedIban);
	const remainder = parsedBigInt % BigInt(97);

	if (!(remainder === BigInt(1))) return false;

	return true;
}
