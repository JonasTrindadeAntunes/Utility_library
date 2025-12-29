/**
 * Checks that all the provided inputs are non-empty arrays.
 *
 * @template T
 * @param {...Array<T>} arrays - One or more arrays to be validated.
 * @returns {boolean} - Returns true if all arrays are valid (non-empty).
 */
function isValidArray<T>(...arrays: Array<T>[]): boolean {
	return arrays.every((array) => Array.isArray(array) && array.length > 0);
}

/**
 * Checks if a value is a primitive (string, number, boolean, null, undefined, ...).
 *
 * @template T
 * @param {T} item - The value to check.
 * @returns {boolean} - Returns `true` if the item is a primitive, otherwise `false`.
 */
function isValidPrimitive<T>(item: T): boolean {
	return typeof item !== 'object' || item === null;
}

/**
 * Checks if a value is a non-null object.
 *
 * @template T
 * @param {T} obj - The value to check.
 * @returns {boolean} - Returns `true` if the item is an object and not `null`, otherwise `false`.
 */
function isValidObject<T>(obj: T): boolean {
	return typeof obj === 'object' && obj !== null;
}

/**
 * Converts a primitive value to a string key, respecting case sensitivity.
 *
 * @template T
 * @param {T} item - The primitive value to process.
 * @param {boolean} caseSensitive - Whether the comparison should be case-sensitive.
 * @returns {string} - A string representation of the primitive used for comparison.
 */
function handlePrimitives<T>(item: T, caseSensitive: boolean): string {
	return !caseSensitive && typeof item === 'string' ? item.toLowerCase() : String(item);
}

/**
 * Converts an object into a comparable string key.
 * Sort the object keys to ensure that objects with the same keys but in a different order are still considered duplicates.
 * Each key-value pair is represented as a string, with optional case sensitivity for string values.
 *
 * @param {object} item - The object to generate a comparison key for.
 * @param {boolean} caseSensitive - Whether string values should be case-sensitive.
 * @returns {string} - A stringified key representing the object's structure and values.
 */
function handleObjects(item: object, caseSensitive: boolean): string {
	// Sort keys to ensure consistent order, {a: 1, b: 2} is the same as {b: 2, a: 1}
	const keys = Object.keys(item).sort();

	const values = keys.map((key) => {
        const value = (item as any)[key];

		// For each key-value pair, return a string representation of the key and value
        if (typeof value === 'string') return caseSensitive ? key + ':' + value : key + ':' + value.toLowerCase();
		
        if (isValidObject(value)) return key + ':' + handleObjects(value, caseSensitive);

        return key + ':' + String(value);
    });

	// Returns a string on format key-value pairs ["a:1","b:2"]
	return JSON.stringify(values);
}

/**
 * Removes duplicate entries from an array. Supports both primitive values (e.g., numbers, strings) and objects.
 * For objects, duplicate detection is based on their key-value pairs, with optional case sensitivity for string comparisons.
 *
 * **Important Notes:**
 *  - The function considers the case sensitivity for string values but **not for object keys**. Object keys are always treated as distinct based on their casing.
 *  - For objects with the same structure and values, duplicates are removed regardless of the order of the keys in the object.
 *
 * @export
 * @template T
 * @param {Array<T>} array - The array of values from which duplicates should be removed.
 * @param {boolean} [caseSensitive=false] - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.
 * @returns {Array<T>} - A new array with duplicates removed.
 *
 * @example
 *	const objectsWithDuplicates = [
 *	{ a: 1, b: 2 },
 *	{ a: 1, b: 2 },		// Duplicate of the first object
 *
 *	{ a: 3, b: 4 },
 *	{ A: 3, b: 4 },		// Always considered different because the keys are different
 *
 *	{ a: 'a', b: 6 },
 *	{ a: 'A', b: 6 },	// Treated as duplicate if caseSensitive is false
 *
 *	{ A: 'C', b: 7 },
 *	{ a: 'c', b: 7 },	// Always considered different because the keys are different
 *
 *	{ a: 'd', b: 10 },
 *	{ b: 10, a: 'D' },	// Treated as duplicate if caseSensitive is false, order does not matter
 *];
 */
export function removeDuplicates<T>(array: Array<T>, caseSensitive: boolean = false): Array<T> {
	if (!isValidArray(array)) return [];

	// Use a Map to store unique entries, with stringified key-value pairs ["a:1","b:2"]
	// The Map format will be Map<each items stringified key-value pair, the original item>
	const map = new Map<string, T>();

	for (const item of array) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);

			if (!map.has(primitive)) map.set(primitive, item);
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);

			if (!map.has(itemKeyValuePair)) map.set(itemKeyValuePair, item);
		}
	}
	return [...map.values()];
}

/**
 * Finds and returns common elements between two arrays **WITHOUT DUPLICATES**. Supports both primitive values and plain objects.
 *
 * - For **primitive values** (string, number, etc.), comparison is based on value.
 * - For **objects**, comparison is based on their key-value pairs with keys sorted for consistency.
 * - Object key casing is always case-sensitive, but string **values** can be compared case-insensitively.
 *
 * @export
 * @template T
 * @param arrayX - The first array to compare.
 * @param arrayY - The second array to compare.
 * @param caseSensitive - [caseSensitive=false] - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.
 * @returns {Array<T>} - The function returns an array of elements that are present in both input arrays.
 *
 * @example
 * const arrayX = [
 *	{ a: 1, b: 2 },
 *	{ a: 1, b: 2 },
 *	{ a: 1, b: 2 },
 *	{ a: '3', b: 4 },
 *	{ a: 'a', b: 6 },
 *	{ A: 'C', b: 7 },
 * 	{ a: 'd', b: 10 },
 *	{ a: 7, b: 9 },
 *];
 *
 * const arrayY = [
 *	{ a: 7, b: 9 },		// COMMON
 *	{ a: 1, b: 2 },		// COMMON
 *	{ a: 1, b: 2 },		// COMMON
 *	{ a: 'A', b: 6 },	// common if caseSensitive = false
 *	{ b: 10, a: 'D' },	// common if caseSensitive = false
 *
 *	{ A: '3', b: 4 },	// not common
 *	{ a: 'c', b: 7 },	// not common
 *	{ a: 32, b: 43 },	// not common
 * ];
 */
export function commonElements<T>(arrayX: Array<T>, arrayY: Array<T>, caseSensitive: boolean = false): Array<T> {
	if (!isValidArray(arrayX, arrayY)) return [];

	const set = new Set<string>();
	const commonSet = new Set<T>();

	for (const item of arrayX) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);
			set.add(primitive);
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);
			set.add(itemKeyValuePair);
		}
	}

	for (const item of arrayY) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);
			if (set.has(primitive)) {
				commonSet.add(item);
				set.delete(primitive); // Ensure we dont add duplicates
			}
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);
			if (set.has(itemKeyValuePair)) {
				commonSet.add(item);
				set.delete(itemKeyValuePair); // Ensure we dont add duplicates
			}
		}
	}

	return [...commonSet];
}

/**
 * Returns a new array containing elements that are present in arrayX but not in arrayY.
 * The comparison supports both primitives and objects, and respects case sensitivity for strings.
 *
 * - For **primitive values**: values must not appear in `arrayY`.
 * - For **objects**: comparison is based on key-value pairs (ignores key order), and string values respect `caseSensitive`.
 *
 * @export
 * @template T
 * @param {Array<T>} arrayX - The first array of elements, from which we will find the difference.
 * @param {Array<T>} arrayY - The second array of elements, used to compare against arrayX.
 * @param {boolean} [caseSensitive=false] - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.
 * @param {boolean} [withDuplicates=false] - A flag that indicates whether duplicates in `arrayX` should be included in the result if they are not in `arrayY`.
 * @returns {Array<T>} - The function returns an array of elements that are in arrayX but not in arrayY.
 *
 * @example
 * const arrayX = [
 *   { a: 1, b: 2 },	// common
 *   { a: 7, b: 9 },	// common
 *   { a: 'a', b: 6 },	// common if caseSensitive = false
 *   { a: 'd', b: 10 },	// common if caseSensitive = false
 *
 *   { a: '3', b: 4 },	// not common, should appear in result
 *   { a: '3', b: 4 },	// not common, should appear in result if withDuplicates = true
 *   { a: '3', b: 4 },	// not common, should appear in result if withDuplicates = true
 *   { A: 'C', b: 7 },	// not common, should appear in result
 *   { a: 12, b: 99 },	// not common, should appear in result
 * ];
 *
 * const arrayY = [
 *   { a: 1, b: 2 },	// common
 *   { a: 7, b: 9 },	// common
 *   { a: 'A', b: 6 },	// common if caseSensitive = false
 *   { b: 10, a: 'D' },	// common if caseSensitive = false
 *
 *   { A: '3', b: 4 },	// not common, but shouldnt appear in result
 *   { a: 'c', b: 7 },	// not common, but shouldnt appear in result
 *   { a: 32, b: 43 },	// not common, but shouldnt appear in result
 * ];
 *
 * arrayDifference(arrayX, arrayY, false, false);
 * // => [ {a: '3', b: 4} , {A: 'C', b: 7}, {a: 12, b: 99} ]
 *
 * arrayDifference(arrayX, arrayY, false, true);
 * // => [ {a: '3', b: 4}, {a: '3', b: 4}, {a: '3', b: 4}, {A: 'C', b: 7}, {a: 12, b: 99} ]
 *
 * arrayDifference(arrayX, arrayY, true, true);
 * // => [ {a: 'a', b: 6}, {a: 'd', b: 10}, {a: '3', b: 4}, {a: '3', b: 4}, {a: '3', b: 4}, {A: 'C', b: 7}, {a: 12, b: 99} ]
 */
export function arrayDifference<T>(
	arrayX: Array<T>,
	arrayY: Array<T>,
	caseSensitive: boolean = false,
	withDuplicates: boolean = false
): Array<T> {
	if (!isValidArray(arrayX)) return [];
	if (!isValidArray(arrayY)) return arrayX;

	const map = new Map<string, number>();
	const arrDifference = new Array<T>();
	const seen = new Set<string>();

	for (const item of arrayY) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);
			map.set(primitive, (map.get(primitive) || 0) + 1);
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);
			map.set(itemKeyValuePair, (map.get(itemKeyValuePair) || 0) + 1);
		}
	}

	for (const item of arrayX) {
		let key: string | undefined;
		if (isValidPrimitive(item)) key = handlePrimitives(item, caseSensitive);

		if (isValidObject(item)) key = handleObjects(item as object, caseSensitive);

		if (key !== undefined) {
			const count = map.get(key) || 0;

			if (count === 0 && withDuplicates) arrDifference.push(item);

			if (count === 0 && !withDuplicates && !seen.has(key)) {
				arrDifference.push(item);
				seen.add(key);
			}

			if (count > 0) map.set(key, count - 1);
		}
	}

	return arrDifference;
}

/**
 * Counts the occurrences of elements in an array.
 * This function handles both primitive values and objects, and respects case sensitivity for string comparison.
 *
 * - **For primitive values**: counts their occurrences.
 * - **For objects**: counts the occurrences of key-value pairs (ignores key order), and respects case sensitivity for string values.
 *
 * @export
 * @template T
 * @param {Array<T>} array - The array of elements for which to count occurrences.
 * @param {boolean} [caseSensitive=false] - A flag that indicates whether the comparison should be case-sensitive. Defaults to `false`.
 * @returns {Array<[string, number]>} - An array of tuples, where each tuple contains an element and its count in the array.
 *
 * @example
 * const arrayX = [
 *   { a: 1, b: 2 }, // unique
 *   { a: 7, b: 9 }, // unique
 *
 *   { a: 'a', b: 6 }, // occurrence 1
 *   { a: 'a', b: 6 }, // occurrence 2
 *   { a: 'A', b: 6 }, // occurrence 3 if caseSensitive = false
 *
 *   { a: '3', b: 4 }, // occurrence 1
 *   { a: '3', b: 4 }, // occurrence 2
 *   { a: '3', b: 4 }, // occurrence 3
 * ];
 *
 */
export function countOccurrences<T>(array: Array<T>, caseSensitive: boolean = false): Array<[string, number]> {
	if (!isValidArray(array)) return [];

	const map = new Map<string, number>();

	for (const item of array) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);
			map.set(primitive, (map.get(primitive) || 0) + 1);
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);
			map.set(itemKeyValuePair, (map.get(itemKeyValuePair) || 0) + 1);
		}
	}

	return [...map];
}

/**
 * Returns an array of duplicate elements found in the input array
 *
 * The comparison can be case-sensitive or case-insensitive (default is case-insensitive).
 * It works with both primitive values (string, number, boolean) and plain objects.
 * For objects, equality is determined by their key-value structure, optionally considering case.
 *
 * @export
 * @template T
 * @param {Array<T>} array - The input array containing elements of type T.
 * @param {boolean} [caseSensitive=false] - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.
 * @returns {Array<T>} - The function returns an array containing duplicate elements from the input array.
 *
 * @example
 * const arrayReturnDuplicates = [
 *   { a: 1, b: 2 },	// unique
 *   { a: 7, b: 9 },	// unique
 *
 *   { a: 'a', b: 6 },	// occurrence 1
 *   { a: 'a', b: 6 },	// duplicate (occurrence 2)
 *   { a: 'A', b: 6 },	// duplicate if caseSensitive = false
 *
 *   { a: '3', b: 4 },	// occurrence 1
 *   { a: '3', b: 4 },	// duplicate (occurrence 2)
 *   { a: '3', b: 4 },	// duplicate (occurrence 3)
 * ];
 *
 */
export function returnDuplicates<T>(array: Array<T>, caseSensitive: boolean = false): Array<T> {
	if (!isValidArray(array)) return [];

	const set = new Set<string>();
	const setDuplicates = new Set<T>();

	for (const item of array) {
		if (isValidPrimitive(item)) {
			const primitive = handlePrimitives(item, caseSensitive);

			if (!set.has(primitive)) set.add(primitive);
			else setDuplicates.add(item); // If set has the primitive add the item to setDuplicates
		}

		if (isValidObject(item)) {
			const itemKeyValuePair = handleObjects(item as object, caseSensitive);

			if (!set.has(itemKeyValuePair)) set.add(itemKeyValuePair);
			else setDuplicates.add(item); // If set has the itemKeyValuePair add the item to setDuplicates
		}
	}
	return [...setDuplicates];
}

/**
 * Removes duplicate objects from an array based on a specified key.
 * - The comparison supports case sensitivity for string values.
 * - Only the first occurrence of each unique key value is retained.
 *
 * @template T - The object type within the array.
 * @template {keyof T} K - The key of the object to compare for duplicates.
 * @param {Array<T>} array - The array of objects to filter.
 * @param {K} key - The key within each object to check for duplicates.
 * @param {boolean} [caseSensitive=false] - Whether string comparison should be case-sensitive.
 * @returns {Array<T>} A new array with duplicates (based on key) removed.
 *
 * @example
 *
 * const obj = [
 *   { name: 'Jonas', age: 29 },
 *   { name: 'Jonas', age: 29 }, // Duplicate of the first object
 *   { name: 'Jonas', age: 29 }, // Duplicate of the first object
 *
 *   { name: 'jonas', age: 30 }, // Duplicate of the first object if caseSensitive = false
 *   { name: 'jonas', age: 30 }, // Duplicate of the first object if caseSensitive = false
 *   { name: 'jonas', age: 30 }, // Duplicate of the first object if caseSensitive = false
 *   { name: 'Joao', age: 30 },
 * ];
 */
export function removeDuplicatesByKeyInArray<T, K extends keyof T>(
	array: Array<T>,
	key: K,
	caseSensitive: boolean = false
): Array<T> {
	if (!isValidArray(array)) return [];

	const seen = new Set<string>();
	const result = new Array<T>();

	for (const item of array) {
		const keyValue = item[key];

		if (isValidPrimitive(keyValue)) {
			const primitive = handlePrimitives(keyValue, caseSensitive);

			if (!seen.has(primitive)) {
				seen.add(primitive);
				result.push(item);
			}
		}
	}

	return result;
}

/**
 * Removes falsy values from an array, while keeping `true` values.
 * Falsy values include: `false`, `0`, `''`, `null`, `undefined`, and `NaN`.
 * Truthy values such as `true`, objects, arrays, numbers (except 0), functions, etc. are retained.
 *
 * @export
 * @template T
 * @param {Array<T>} array - The input array that may contain falsy and truthy values.
 * @returns {Array<T>} - Returns a new array with all falsy values removed, except `true`.
 *
 * @example
 * const complexArray = [
 *   0,                    // Falsy
 *   '',                   // Falsy
 *   null,                 // Falsy
 *   undefined,            // Falsy
 *   NaN,                  // Falsy
 *   false,                // Falsy
 *   true,                 // Truthy
 *   { key: 'value' },     // Truthy (object)
 *   [1, 2, 3],            // Truthy (array)
 *   { nested: { key: 'value' } }, // Truthy (nested object)
 *   [],                   // Truthy (empty array)
 *   {},                   // Truthy (empty object)
 *   42,                   // Truthy (number)
 *   () => {},             // Truthy (function)
 * ];
 *
 */
export function removeFalsyValues<T>(array: Array<T>): Array<T> {
	if (!isValidArray(array)) return [];

	return array.filter((value) => Boolean(value));
}

/**
 * Sorts an array of objects based on a specified key.
 *
 * @export
 * @template T - The type of objects in the array.
 * @template {keyof T} K - The key of the object to sort by.
 * @param {Array<T>} arr - The array of objects to sort.
 * @param {K} key - The key within the objects to sort the array by.
 * @param {boolean} [desc=false] - Whether to sort in descending order. Defaults to ascending.
 * @returns {Array<T>} - The sorted array of objects.
 *
 * @example
 * const users = [
 *   { name: 'Jonas', age: 30 },
 *   { name: 'Joao', age: 33 },
 *   { name: 'Quim', age: 31 }
 * ];
 *
 * sortArrayByKey(users, 'age');
 * // Result:
 * // [
 * //   { name: 'Jonas', age: 30 },
 * //   { name: 'Quim', age: 31 },
 * //   { name: 'Joao', age: 33 }
 * // ]
 *
 * sortArrayByKey(users, 'name', true);
 * // Result:
 * // [
 * //   { name: 'Quim', age: 31 },
 * //   { name: 'Jonas', age: 30 },
 * //   { name: 'Joao', age: 33 }
 * // ]
 */
export function sortArrayByKey<T, K extends keyof T>(array: Array<T>, key: K, desc: boolean = false): Array<T> {
	if (!isValidArray(array)) return [];

	return array.sort((a, b) => {
		const firstValue = a[key];
		const secondValue = b[key];

		if (firstValue < secondValue) return desc ? 1 : -1;

		if (firstValue > secondValue) return desc ? -1 : 1;

		return 0;
	});
}

/**
 * Groups the elements of an array by a specific key.
 *
 * @export
 * @template T - The type of elements in the input array.
 * @template {keyof T} K - The key in the element type `T` that will be used for grouping.
 * @param {Array<T>} array - The array of objects to be grouped.
 * @param {K} key - The key on which to group the elements.
 * @returns {Array<T[]>} - An array of arrays, where each inner array contains elements grouped by the value of the specified key.
 *
 * @example
 * const arr = [
 *   { name: 'Jonas', age: 30, occupation: 'Developer' },
 *   { name: 'Joao', age: 33, occupation: 'Designer' },
 *   { name: 'Quim', age: 34, occupation: 'Developer' },
 *   { name: 'Quim1', age: 37, occupation: 'Designer' },
 *   { name: 'Quim2', age: 39, occupation: 'Designer' },
 * ];
 *
 * const grouped = groupArrayByKey(arr, 'occupation');
 *
 * // Result:
 * // [
 * //   [
 * //     { name: 'Jonas', age: 30, occupation: 'Developer' },
 * //     { name: 'Quim', age: 34, occupation: 'Developer' }
 * //   ],
 * //   [
 * //     { name: 'Joao', age: 33, occupation: 'Designer' },
 * //     { name: 'Quim1', age: 37, occupation: 'Designer' },
 * //     { name: 'Quim2', age: 39, occupation: 'Designer' }
 * //   ]
 * // ]
 */
export function groupArrayByKey<T, K extends keyof T>(array: Array<T>, key: K): Array<T[]> {
	if (!isValidArray(array)) return [];

	const groupMap = new Map<string, T[]>();

	for (const element of array) {
		const valueHasNewKey = element[key] as string;

		if (!groupMap.has(valueHasNewKey)) groupMap.set(valueHasNewKey, []);

		const existGroup = groupMap.get(valueHasNewKey);
		if (existGroup !== undefined) {
			existGroup.push(element);
		}
	}

	return [...groupMap.values()];
}

/**
 * Splits an array of objects into two subarrays based on a specific key-value pair.
 *
 * The function iterates over each element in the input array and checks if the value of the specified key matches the given value.
 * It returns a tuple (array of two arrays):
 * - The first array contains all elements where the value of the specified key equals the given value.
 * - The second array contains all other elements.
 *
 * @export
 * @template T
 * @template {keyof T} K
 * @template {T[K]} V
 * @param {Array<T>} array - The array of objects to be split.
 * @param {K} key - The key whose value is used for comparison.
 * @param {V} value - The value to match against each object's key.
 * @returns {Array<T[]>} An array containing two subarrays: [matchedItems, unmatchedItems].
 *
 * @example
 * const arr = [
 *   { name: 'Joao', age: 30, occupation: 'Designer' },
 *   { name: 'Jonas1', age: 29, occupation: 'Designer' },
 *   { name: 'Jonas', age: 28, occupation: 'Developer' },
 *   { name: 'Joao1', age: 30, occupation: 'Tester' },
 *   { name: 'Joao2', age: 30, occupation: 'QA' },
 * ];
 *
 * const result = splitArrayByKeyValue(arr, 'age', 30);
 *
 * // Result:
 * // [
 * //   [
 * //     { name: 'Joao', age: 30, occupation: 'Designer' },
 * //     { name: 'Joao1', age: 30, occupation: 'Tester' },
 * //     { name: 'Joao2', age: 30, occupation: 'QA' }
 * //   ],
 * //   [
 * //     { name: 'Jonas1', age: 29, occupation: 'Designer' },
 * //     { name: 'Jonas', age: 28, occupation: 'Developer' }
 * //   ]
 * // ]
 */
export function splitArrayByKeyValue<T, K extends keyof T, V extends T[K]>(
	array: Array<T>,
	key: K,
	value: V
): Array<T[]> {
	if (!isValidArray(array)) return [];

	const splitedArray: Array<T[]> = [[], []];

	array.reduce((arr, element) => {
		if (element[key] === value) splitedArray[0].push(element);
		else splitedArray[1].push(element);
		return arr;
	}, splitedArray);

	return splitedArray;
}
