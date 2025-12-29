import { regionPrefixesPT, mobilePrefixesPT } from './isPhoneNumberConfig.ts';

/**
 * Validates if a given phone number is a valid Portuguese phone number.
 *
 * The function checks:
 * - The presence of only numeric characters (ignoring spaces and dashes).
 * - The correct country code (+351 or 00351).
 * - The correct length of 9 digits.
 * - If the number belongs to a valid mobile or regional prefix.
 *
 * @export
 * @param {string} stringPhoneNumber - The phone number string to validate.
 * @returns {boolean} - Returns `true` if the phone number is valid, otherwise `false`.
 */
export function isPhoneNumberPT(stringPhoneNumber: string): boolean {
	if (stringPhoneNumber.length === 0 || stringPhoneNumber.match(/[A-Z]|[a-z]/)) return false;

	let strPhone = stringPhoneNumber.replace(/ +|-/g, '');

	// Handle (+351) on +351 912 345 678
	if (strPhone.startsWith('+351')) strPhone = strPhone.slice(4);

	// Handle (00351) 00351 915 678 234
	if (strPhone.startsWith('00351')) strPhone = strPhone.slice(5);

	// Handle PT length number === 9 (Example : PT number === 915 678 234)
	if (strPhone.length !== 9) return false;

	// Handle indicatives mobile or region (91)5 678 234 or (22) 642 53 83
	const twoDigitsIndicative = strPhone.slice(0, 2);

	// Handle indicatives region 351 (252) 64 53 83
	const threeDigitsIndicative = strPhone.slice(0, 3);

	// Check if the phone number matches any region or mobile prefix
	if (regionPrefixesPT.has(twoDigitsIndicative) || mobilePrefixesPT.has(twoDigitsIndicative)) return true;

	if (regionPrefixesPT.has(threeDigitsIndicative)) return true;

	return false;
}
