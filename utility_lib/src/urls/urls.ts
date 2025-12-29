/**
 * Checks whether the given input is a valid string.
 *
 *
 * @template T - The type of the input value.
 * @param {T} str - The value to check.
 * @returns {boolean} - Returns `true` if the value is a string, otherwise `false`.
 *
 * @example
 * isValidString('hello'); // true
 * isValidString(42);      // false
 * isValidString(null);    // false
 */
function isValidString<T>(str: T): boolean {
	return typeof str === 'string';
}

/**
 * Checks whether the given input is a valid URL.
 *
 * Accepts either a `string` or a `URL` object. Returns `true` if the input can be
 * successfully parsed by the `URL` constructor, otherwise returns `false`.
 *
 * @template {URL | string} T - The type of the input, either a URL object or a string.
 * @param {T} url - The input to validate as a URL.
 * @returns {boolean} - Returns `true` if the input is a valid URL, otherwise `false`.
 *
 * @example
 * isValidUrl('https://example.com'); // true
 * isValidUrl('not a url');           // false
 */
function isValidUrl<T extends URL | string>(url: T): boolean {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
}

/**
 * Checks if a URL uses HTTPS protocol.
 *
 * This utility ensures the provided URL is valid before checking its protocol.
 * It returns `true` only if the URL is valid and explicitly uses `https:` as its protocol.
 *
 * @export
 * @param {string} url - The URL string to validate and check.
 * @returns {boolean} - Returns `true` if the URL is valid and uses HTTPS, otherwise `false`.
 *
 * @example
 * isSecureUrl('https://example.com'); // => true
 * isSecureUrl('http://example.com');  // => false
 * isSecureUrl('not-a-url');           // => false
 */
export function isSecureUrl(url: string): boolean {
	if (isValidUrl(url)) return new URL(url).protocol === 'https:';
	else return false;
}

/**
 * Parses query parameters from a URL (string or URL object) into a plain object.
 *
 * If a query key appears multiple times, its values are returned as an array.
 * Otherwise, values are returned as strings.
 *
 * @export
 * @template T - The expected shape of the resulting object.
 * @param {(string | URL)} url - The input URL to parse, either as a string or a URL instance.
 * @returns {T} - An object representing the parsed query parameters.
 *
 * @example
 *
 * parseURLToObject('https://www.test.org/?param_1=val_1&x=7&y=9&y=10')
 * // => { param_1: 'val_1', x: '7', y: ['9', '10'] }
 *
 * @example
 *
 * parseURLToObject('https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer')
 * // => { user: 'Jonas', age: '30', hobbies: 'gaming', occupation: ['developer', 'designer'] }
 *
 */
export function parseURLToObject<T>(url: string | URL): T {
	const obj: { [key: string]: string | string[] } = {};
	let searchParams: URLSearchParams = new URLSearchParams();

	if (isValidString(url)) {
		const newURL = new URL(url);
		searchParams = newURL.searchParams;
	}

	if (isValidUrl(url) && url instanceof URL) searchParams = url.searchParams;

	for (const [key, value] of searchParams.entries()) {
		if (obj.hasOwnProperty(key)) {
			if (Array.isArray(obj[key])) obj[key].push(value);
			else obj[key] = [obj[key], value];
		} else obj[key] = value;
	}

	return obj as T;
}

/**
 * Serializes a flat object into a URL query string.
 *
 * Handles both string values and arrays of strings. If a key contains an array,
 * each value in the array is serialized as a separate key-value pair using the same key.
 *
 *
 * @export
 * @template {object} T - The type of the input object.
 * @param {T} obj - The object to serialize into a query string.
 * @returns {string} - The resulting URL query string.
 *
 * @example
 * serializeObjectToQuery({
 *   user: 'Jonas',
 *   age: 30,
 *   hobbies: ['gym', 'gaming'],
 *   occupation: ['developer', 'designer'],
 * });
 *
 * // => "user=Jonas&age=30&hobbies=gym&hobbies=gaming&occupation=developer&occupation=designer"
 */
export function serializeObjectToQuery<T extends object>(obj: T): string {
	let query = '';

	for (const key in obj) {
		const value = obj[key];

		if (Array.isArray(value)) {
			value.forEach((v) => {
				query += `${query ? '&' : ''}${encodeURIComponent(key)}=${encodeURIComponent(v as string)}`;
			});
		} else query += `${query ? '&' : ''}${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`;
	}

	return query;
}

/**
 * Removes a query parameter from a given URL string.
 *
 * @export
 * @param {string} url - The full URL string to process.
 * @param {string} key - The query parameter key to remove.
 * @returns {string} - The updated URL string without the specified query parameter, or an empty string if the input URL is invalid.
 *
 * @example
 *
 * removeQueryParam('https://example.com/?user=Jonas&age=30', 'user'); // => 'https://example.com/?age=30'
 * removeQueryParam('https://example.com/?user=Jonas&age=30', 'nonexistent'); // => 'https://example.com/?user=Jonas&age=30'
 * removeQueryParam('not-a-url', 'user'); // => ''
 */
export function removeQueryParam(url: string, key: string): string {
	if (!isValidUrl(url)) return '';

	const parsedUrl = new URL(url);
	parsedUrl.searchParams.delete(key);

	return parsedUrl.toString();
}

/**
 * Adds or updates a query parameter in the given URL.
 *
 * This function adds a new query parameter with the specified key and value to the URL.
 * If the key already exists, its value will be updated to the new value. The function
 * will return the updated URL as a string. If the URL is invalid, it returns an empty string.
 *
 * @export
 * @param {string} url - The URL to which the query parameter will be added or updated.
 * @param {string} key - The key (name) of the query parameter.
 * @param {string} value - The value of the query parameter to be set.
 * @returns {string} - The updated URL with the new or updated query parameter,
 *                             or an empty string if the input URL is invalid.
 *
 * @example
 *
 * addQueryParam('https://example.com/?user=Jonas&age=30', 'hobbies', 'gaming');
 * // => 'https://example.com/?user=Jonas&age=30&hobbies=gaming'
 *
 * addQueryParam('https://example.com/?user=Jonas&age=30&hobbies=gaming', 'age', '31');
 * // => 'https://example.com/?user=Jonas&age=31&hobbies=gaming'
 *
 * addQueryParam('https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer', 'occupation', 'manager');
 * // => 'https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=manager'
 *
 * addQueryParam('not-a-url', 'user', 'Jonas');
 * // => ''
 */
export function addQueryParam(url: string, key: string, value: string): string {
	if (!isValidUrl(url)) return '';

	const parsedUrl = new URL(url);
	parsedUrl.searchParams.set(key, value);

	return parsedUrl.toString();
}

/**
 * Converts a string into a URL-friendly format .
 * This is useful for generating clean, readable URLs or slugs from arbitrary text.
 *
 * @export
 * @param {string} str - The string to convert into a URL-friendly format.
 * @returns {string} - The URL-friendly version of the input string.
 *
 * @example
 * convertToUrlFriendly('Welcome to pvz! Lets go?');
 * // => "welcome-to-pvz-lets-go"
 *
 */
export function convertToUrlFriendly(str: string): string | boolean {
	if (!isValidString(str)) return '';

	let result = str.toLowerCase();

	result = result.replace(/\s+/g, '-');

	result = result.replace(/[^a-z0-9\-]/g, ''); // Remove non-alphanumeric characters (except hyphens)

	result = encodeURIComponent(result);

	return result;
}

/**
 * Retrieves the parent pathname of a given URL by removing the last segment of the pathname.
 *
 * @export
 * @param {string} url - The URL for which the parent pathname needs to be retrieved.
 * @returns {string} - The parent pathname (e.g., "/page" from "/page/subpage").
 * Returns an empty string if the URL is invalid, or if URL doesnt have parent pathname .
 *
 * @example
 * parentPathname('https://www.example.com') // => ''
 * parentPathname('https://www.example.com/page') // => ''
 * parentPathname('https://www.example.com/page/subpage') // => '/page'
 * parentPathname('https://www.example.com/page/subpage/subsubpage') // => '/page/subpage'
 * parentPathname('page/subpage/') // => ''
 */
export function parentPathname(url: string): string {
	if (!isValidUrl(url)) return '';

	const path = new URL(url).pathname.split('/');
	const noEmptySegments = path.filter(Boolean);

	if (noEmptySegments.length <= 1) return '';

	noEmptySegments.pop();

	return '/' + noEmptySegments.join('/');
}

/**
 * Extracts and returns the non-empty path segments of a given valid URL.
 *
 * @export
 * @param {string} url - The full URL string from which to extract pathname segments.
 * @returns {string[] } - An array of path segments if the URL is valid, or an empty array if the URL is invalid.
 *
 * @example
 * pathSegments('https://example.com') // => []
 * pathSegments('https://example.com/page') // => ['page']
 * pathSegments('https://example.com/page/subpage') // => ['page', 'subpage']
 * pathSegments('https://example.com/page/subpage/subsubpage') // => ['page', 'subpage','subsubpage']
 * pathSegments('invalid-url') // => []
 */
export function pathSegments(url: string): string[] {
	if (!isValidUrl(url)) return [];

	return new URL(url).pathname.split('/').filter(Boolean);
}
