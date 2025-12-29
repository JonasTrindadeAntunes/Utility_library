/**
 * Converts a camelCase string to snake_case. If the `toConst` parameter is set to `true`,
 * the function converts the result into uppercase `SNAKE_CASE_CONST` format. `toConst` Default´s to false.
 *
 * @export
 * @param {string} string - The camelCase string to convert.
 * @param {boolean} [toConst=false] - Whether to convert the result to snake_case or SNAKE_CASE_CONST. Default´s to false.
 * @returns {string} - The converted snake_case or SNAKE_CASE_CONST string.
 */
export function camelCaseToSnakeCase(string: string, toConst: boolean = false): string {
	if (string.length === 0) return '';

	const formatedString = toConst
		? string.replace(/[A-Z]/g, (char) => ' ' + char)
		: string.replace(/[A-Z]/g, (char) => ' ' + char.toLowerCase());

	const snakeCase = toConst ? formatedString.replace(/ /g, '_').toUpperCase() : formatedString.replace(/ /g, '_');

	return snakeCase;
}

/**
 * Converts a snake_case string to camelCase format. It ensures that words separated by underscores are transformed into a single concatenated string,
 *  where each word (except the first one) starts with an uppercase letter.
 * @export
 * @param {string} string - The snake_case string to convert.
 * @returns {string} - The converted camelCase string.
 */
export function snakeCaseToCamelCase(string: string): string {
	const removedSnakeCase = string.replace(/_/g, ' ');
	const stringToLowerCase = removedSnakeCase.toLocaleLowerCase();
	const capitalizeAllFirstLetter = stringToLowerCase.replace(/\b\w/g, (char) => char.toUpperCase());
	const removeSpaces = capitalizeAllFirstLetter.replace(/ /g, '');
	const firstLetterToLowerCase = removeSpaces.replace(/\w/, (char) => char.toLowerCase());

	return firstLetterToLowerCase;
}

/**
 * Removes duplicate spaces from the input string and normalizes it using the specified Unicode normalization form.
 *
 * This function replaces multiple consecutive spaces with a single space and applies Unicode normalization
 * to ensure consistent representation of characters (e.g., é as a single code point or as e + ́).
 *
 * By default, the normalization form used is NFC (Normalization Form Canonical Composition).
 * If an optional `form` is provided and matches 'NFD', 'NFKC', or 'NFKD', the function will use that instead.
 *
 * @export
 * @param {string} string - The input string to be processed.
 * @param {?string} [form] - The normalization form specified in Unicode Standard Annex #15, Unicode Normalization Forms.
 * @returns {string} - The normalized string with single spaces.
 */
export function removeDuplicateSpacesAndNormalizes(string: string, form?: string): string {
	if (string.length === 0) return '';

	if (form === 'NFD' || form === 'NFKC' || form === 'NFKD') return string.replace(/ +/g, ' ').normalize(form);

	return string.replace(/ +/g, ' ').normalize(); //Defaults to NFC
}

/**
 * Converts a given string to title case format, capitalizing the first letter of each word.
 *
 * @export
 * @param {string} string - The input string to be converted.
 * @returns {string} - The title case formatted string.
 */
export function stringToTitleCase(string: string): string {
	if (string.length === 0) return '';

	let str = string.toLowerCase();
	str = str.replace(/\b\w/g, (char) => char.toUpperCase());

	return str;
}

/**
 * Replaces all occurrences of a substring in a string, with a replacement string.
 *
 * @export
 * @param {string} text - The main string in which occurrences of the substring will be replaced.
 * @param {string} substringSearch - The substring to search for in the text string.
 * @param {string} substringReplace - The string that will replace each occurrence of the substringSearch.
 * @param {boolean} [caseSensitive=false] - A flag to indicate whether the replacement should be case-sensitive. Default is `false` .
 * @returns {string} - A new string with all occurrences of substringSearch replaced
 */
export function replaceAllOcurrencesInString(
	text: string,
	substringSearch: string,
	substringReplace: string,
	caseSensitive: boolean = false
): string {
	if (text.length === 0 || substringSearch.length === 0) return '';
	if (text.length <= substringSearch.length) return '';

	const flags = caseSensitive ? 'g' : 'gi';

	const regex = new RegExp(substringSearch, flags);

	const replaceOcurrences = text.replace(regex, substringReplace);

	return replaceOcurrences;
}

/**
 * Counts the occurrences of a substring within a given string, considering case sensitivity.
 *
 * @export
 * @param {string} text - The main string in which to search for occurrences of the substring.
 * @param {string} substring - The substring to search for within the main string.
 * @param {boolean} [caseSensitive=false] - A flag indicating whether the search should be case-sensitive. Default is `false` .
 * @returns {(number | string)} - Returns the count of occurrences of the substring within the text.
 *                                If either the text or substring is empty, returns ``.
 *                                If the substring is longer than the text, returns `0`.
 */
export function countOccurrencesString(
	text: string,
	substring: string,
	caseSensitive: boolean = false
): number | string {
	if (text.length === 0 || substring.length === 0) return '';
	else if (text.length <= substring.length) return 0;

	let formatedText = caseSensitive ? text : text.toLowerCase();
	const formatedSubstring = caseSensitive ? substring : substring.toLowerCase();

	if (!formatedText.includes(formatedSubstring)) return 0;

	let count: number;
	count = 0;

	let validate: boolean = true;

	while (validate) {
		let indexStartSubstring = formatedText.indexOf(formatedSubstring);
		let indexEndSubstring = indexStartSubstring + formatedSubstring.length;

		formatedText = formatedText.slice(indexEndSubstring, formatedText.length);
		count++;

		if (formatedText.length === 0 || formatedText.length <= formatedSubstring.length) validate = false;
	}

	return count;
}

/**
 * Decodes a Base64-encoded string.
 * This function supports both **browser** and **Node.js** environments:
 * - In **browsers**, it uses `window.atob()` to decode the Base64 string.
 * - In **Node.js**, it uses `Buffer` to decode the string.
 *
 * @export
 * @param {string} string - The Base64-encoded string to be decoded.
 * @returns {string} - The decoded string.
 */
export function decodeStringFromBase64(string: string): string {
	if (string.length === 0) return '';

	if (typeof window !== 'undefined' && window.atob) {
		return window.atob(string);
	} else {
		return Buffer.from(string, 'base64').toString('utf-8');
	}
}

/**
 * Encodes a given string into Base64 format.
 * This function works in both browser and Node.js environments:
 * - Uses `window.btoa` in the browser.
 * - Uses `Buffer` in Node.js.
 *
 * @export
 * @param {string} string - The input string to be encoded.
 * @returns {string} - The Base64 encoded string.
 */
export function encodeStringToBase64(string: string): string {
	if (string.length === 0) return '';

	if (typeof window !== 'undefined' && window.btoa) {
		return window.btoa(string);
	} else {
		return Buffer.from(string, 'utf-8').toString('base64');
	}
}
