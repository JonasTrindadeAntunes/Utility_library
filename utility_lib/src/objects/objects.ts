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
 * Checks if all provided Sets are valid (they are instances of Set and not empty).
 *
 * @template T
 * @param {...Set<T>[]} sets - One or more Set instances to validate.
 * @returns {boolean} - Returns true if all Sets are valid and non-empty, otherwise false.

 */
function isValidSet<T>(...sets: Set<T>[]): boolean {
	return sets.every((set) => set instanceof Set && set.size > 0);
}

/**
 * Recursively removes specified keys from an object and all its nested objects.
 *
 * This function modifies the object in place. It removes any properties that match the provided list of keys,
 * even if they are deeply nested within the object.
 *
 * @template {object} T - The type of the input object.
 * @template {keyof T} K - Keys from the object to be removed.
 * @param {T} obj - The object from which keys will be recursively removed.
 * @param {Array<K>} props - An array of property names to be removed from all levels of the object.
 */
function removeNestedKeys<T extends object, K extends keyof T>(obj: T, props: Array<K>): void {
	for (const key of Object.keys(obj)) {
		const value = (obj as any)[key];

		if (props.includes(key as K)) Reflect.deleteProperty(obj, key);

		if (isValidObject(value) && !Array.isArray(value)) removeNestedKeys(value, props);
	}
}

/**
 * Counts the number of enumerable own properties (keys) in a given object.
 *
 * @export
 * @param {object} obj - The object whose keys are to be counted.
 * @param {boolean} [nested=false] - Whether to count keys recursively in nested objects.
 * @returns {number} - The number of keys in the object. Returns 0 if the input is not a valid object.
 *
 * @example
 * const obj1 = {};
 * const obj2 = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj3 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 * const obj4 = { name: 'Joao', age: 30, occupation: 'Developer', address: { city: 'Porto', zip: 4000 }};
 *
 * countKeysInObject(obj1); // => 0
 * countKeysInObject(obj2); // => 3
 * countKeysInObject(obj3); // => 4
 *
 * countKeysInObject(obj4) // => 4
 * ccountKeysInObject(obj4,true) // => 6 (includes 'city' and 'zip' from nested object)
 */
export function countKeysInObject(obj: object, nested: boolean = false): number {
	if (!isValidObject(obj)) return 0;

	if (nested) return nestedKeys(obj).length;
	else return Object.keys(obj).length;
}

/**
 * Checks if an object is empty.
 *
 * @export
 * @param {object} obj - The object to check if it´s empty
 * @returns {boolean} - Returns `true` if the object is empty, otherwise `false`
 *
 * @example
 * const obj1 = {};
 * const obj2 = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj3 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 *
 * isObjectEmpty(obj1); // => true
 * isObjectEmpty(obj2); // => false
 * isObjectEmpty(obj3); // => false
 */
export function isObjectEmpty(obj: object): boolean {
	if (isValidObject(obj) && Object.keys(obj).length === 0) return true;
	else return false;
}

/**
 * Removes specified properties from an object.
 * If `nested` is true, it will also remove matching keys from nested objects recursively.
 * Accepts either an array or a set of keys to remove. If a Set is provided, it takes precedence.
 *
 * @export
 * @template {object} T - The type of the input object.
 * @template {keyof T} K - Keys of the object to be removed.
 * @param {T} obj - The object from which properties will be removed.
 * @param {(Array<K> | Set<K>)} props - An array or Set of property names to be removed.
 * @param {boolean} [nested=false] - If true, remove matching keys recursively from nested objects.
 * @returns {T} - The updated object with specified properties removed.
 *
 * @example
 * const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 * const obj3 = { name: 'Maria', age: 25, occupation: 'Designer', country: 'Portugal' };
 * const obj4 = {
 *   name: 'Ana',
 *   details: { age: 28, city: 'Lisbon' },
 *   occupation: 'Engineer'
 * };
 *
 * // Example 1: Removing multiple properties using an array
 * removePropertiesFromObject(obj1, ['name', 'occupation']);
 * // => { age: 29 }
 *
 * // Example 2: Removing a property using a Set
 * removePropertiesFromObject(obj2, new Set(['city']));
 * // => { name: 'Joao', age: 30, occupation: 'Developer' }
 *
 * // Example 3: Removing non-existent property
 * removePropertiesFromObject(obj3, ["nonExistentKey" as keyof typeof obj3]);
 * // => { name: 'Maria', age: 25, occupation: 'Designer', country: 'Portugal' }
 *
 * // Example 4: Removing nested keys (non-nested mode)
 * removePropertiesFromObject(obj4, ["city" as keyof typeof obj4], false);
 * // => 'city' inside 'details' is NOT removed
 *
 * // Example 5: Removing nested keys (nested mode)
 * removePropertiesFromObject(obj4, ["city" as keyof typeof obj4], true);
 * // => 'city' is removed from 'details'
 */
export function removePropertiesFromObject<T extends object, K extends keyof T>(
	obj: T,
	props: Array<K> | Set<K>,
	nested: boolean = false
): T {
	if (!(isValidObject(obj) && (Array.isArray(props) || isValidSet(props)))) return {} as T;

	const propsSet = Array.isArray(props) ? new Set(props) : props;

	if (propsSet.size === 0) return {} as T;

	if (nested) removeNestedKeys(obj, props as Array<K>);

	if (!nested)
		for (const key of Object.keys(obj)) {
			if (propsSet.has(key as K)) Reflect.deleteProperty(obj, key);
		}

	return obj;
}

/**
 * Freezes an object, preventing any modifications to its properties.
 * Once frozen, new properties cannot be added, existing properties cannot be removed, and the values of existing properties cannot be changed.
 *
 * @export
 * @param {object} obj - The object to be frozen.
 * @returns {(boolean | object)} - Returns the frozen object if successful, otherwise returns false if the input is not a valid object.
 */
export function freezeObject(obj: object): boolean | object {
	if (!isValidObject(obj)) return false;

	return Object.freeze(obj);
}

/**
 * Checks if all specified keys (from an array or a set) exist in the given object.
 * Optionally checks recursively for nested keys.
 *
 * @export
 * @template {object} T - The object type.
 * @template {keyof T} K - The keys being checked against the object.
 * @param {T} obj - The object to check for the specified keys.
 * @param {(Array<K> | Set<K>)} props - An array or set of property names to verify.
 * @param {boolean} [nested=false] - Whether to search for the keys recursively in nested objects.
 * @returns {boolean} - `true` if all keys are found in the object (or its nested structure if `nested` is true), otherwise `false`.
 *
 * @example
 * const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 * const obj3 = {
 *   name: 'Joao',
 *   age: 30,
 *   occupation: 'Developer',
 *   address: { city: 'Porto', zip: 4000 }
 * };
 *
 * // Example 1: All keys exist in the object
 * hasObjectKeys(obj1, ['name', 'occupation']);
 * // => true
 *
 * // Example 2: Some keys do not exist in the object
 * hasObjectKeys(obj2, ['nonexistence']);
 * // => false
 *
 * // Example 3: Using a Set instead of an array
 * hasObjectKeys(obj1, new Set(['name', 'age']));
 * // => true
 *
 * // Example 4: Empty array of keys
 * hasObjectKeys(obj1, []);
 * // => false
 *
 * // Example 5: Invalid input (non-object)
 * hasObjectKeys(null as unknown as object, ['name']);
 * // => false
 *
 * // Example 6: Nested key exists, recursive check enabled
 * hasObjectKeys(obj3, ['city'], true);
 * // => true
 *
 * // Example 7: Nested key exists, but not at the top level
 * hasObjectKeys(obj3, ['city'], false);
 * // => false
 */
export function hasObjectKeys<T extends object, K extends keyof T>(
	obj: T,
	props: Array<K> | Set<K>,
	nested: boolean = false
): boolean {
	if (!(isValidObject(obj) && (Array.isArray(props) || props instanceof Set))) return false;

	const propsSet = Array.isArray(props) ? new Set(props) : props;

	if (propsSet.size === 0) return false;

	if (!nested) {
		const keysInObjectSet = new Set(Object.keys(obj));

		for (const key of props) {
			if (!keysInObjectSet.has(key as string)) return false;
		}

		return true;
	}

	if (nested) {
		const keysInObjectSet = nestedKeys(obj);

		for (const key of props) {
			if (!keysInObjectSet.includes(key)) return false;
		}

		return true;
	}

	return false;
}

/**
 * Creates a new object containing only the specified keys from the original object.
 *
 * @export
 * @template {object} T - The type of the original object.
 * @template {keyof T} K - The keys to be selected from the object.
 * @param {T} obj - The original object to extract keys from.
 * @param {K[]} keys - The array of keys to retain in the new object.
 * @returns {T} - New object containing only the specified keys with the original descriptors.
 *
 * @example
 * const obj1 = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 *
 * // Example 1: Selecting multiple keys
 * objectWithSpecifiedKeys(obj1, ['name', 'occupation']);
 * // => { name: 'Jonas', occupation: 'Developer' }
 *
 * // Example 2: Selecting a single key
 * objectWithSpecifiedKeys(obj2, ['city']);
 * // => { city: 'Porto' }
 *
 * // Example 3: Selecting keys that do not exist in the object
 * objectWithSpecifiedKeys(obj2, ['nonExistentKey']);
 * // => {}
 */
export function objectWithSpecifiedKeys<T extends object, K extends keyof T>(obj: T, keys: K[]): T {
	if (!isValidObject(obj)) return {} as T;
	if (keys.length <= 0) return obj as T;

	const keysInObject = Object.keys(obj);
	const newKeysSet = new Set(keys);

	const newObject = {} as T;

	for (const key of keysInObject) {
		if (newKeysSet.has(key as K)) {
			const descriptor = Object.getOwnPropertyDescriptor(obj, key);
			if (descriptor) {
				Object.defineProperty(newObject, key, descriptor);
			}
		}
	}

	return newObject;
}

/**
 * Merges two objects into one. If both objects contain the same key, the value from `object2` will overwrite the value from `object1`.
 *
 * @export
 * @param {object} object1 - The first object to merge.
 * @param {object} object2 - The second object to merge.
 * @returns {(object | boolean)} - Returns the merged object if both inputs are valid objects, otherwise returns `false`.
 *
 * @example
 * const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const obj1 = { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' };
 * const obj2 = { name: 'Jonas', age: 28, occupation: 'Designer', nif: '1234567' };
 *
 * console.log(mergeTwoObjects(obj, obj1));
 * // => { name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto' }
 *
 * console.log(mergeTwoObjects(obj, obj2));
 * // => { name: 'Jonas', age: 28, occupation: 'Designer', city: 'Porto', nif: '1234567' }
 */
export function mergeTwoObjects(object1: object, object2: object): object | boolean {
	if (!isValidObject(object1) || !isValidObject(object2)) return false;

	return Object.assign(object1, object2);
}

/**
 * Renames specified keys in an object while preserving property descriptors.
 * Removes the old keys after renaming.
 *
 * @export
 * @param {object} obj - The original object whose keys should be renamed.
 * @param {object} objNewKeys - An object mapping old keys to new keys.
 * @returns {object} - A modified object with renamed keys, while maintaining the original property descriptors.
 *
 * @example
 * const obj = { name: 'Jonas', age: 29, occupation: 'Developer' };
 * const newKeys = { name: 'fullName', age: 'yearsOld' };
 *
 * const newObject = renameKeysOfObject(obj, newKeys);
 *
 * console.log(newObject);
 * // => { occupation: 'Developer', fullName: 'Jonas', yearsOld: 29 }
 */
export function renameKeysOfObject(obj: object, objNewKeys: object): object {
	if (!isValidObject(obj)) return {};
	if (!isValidObject(objNewKeys)) return obj;

	const keysInObjectSet = new Set(Object.keys(obj));

	for (const [oldKey, newKey] of Object.entries(objNewKeys)) {
		if (keysInObjectSet.has(oldKey)) {
			const descriptor = Object.getOwnPropertyDescriptor(obj, oldKey);
			if (descriptor) {
				Object.defineProperty(obj, newKey, descriptor);
				Reflect.deleteProperty(obj, oldKey);
			}
		}
	}

	return obj;
}

/**
 * Recursively removes all `null` and `undefined` values from an object,
 * including values nested within child objects. After cleaning, any nested
 * object that becomes empty as a result will also be removed.
 *
 * This function mutates the original object.
 *
 * @param {object} obj - The object to be cleaned. It will be modified in-place.
 *
 */
function deepCleanObject(obj: object): void {
	for (const [key, value] of Object.entries(obj)) {
		if (isValidObject(obj) && !Array.isArray(value) && value !== null) {
			deepCleanObject(value);
			if (Object.keys(value).length === 0) Reflect.deleteProperty(obj, key);
		}

		if (value === null || value === undefined) Reflect.deleteProperty(obj, key);
	}
}

/**
 * Removes keys from an object that have `null` or `undefined` values.
 * If `nested` is `true`, the cleaning is applied recursively to all nested objects.
 *
 * @export
 * @param {object} obj - The object from which `null` and `undefined` values should be removed.
 * @param {boolean} [nested=false] - Whether to clean nested objects recursively.
 * @returns {object} - The updated object without `null` or `undefined` values.
 *
 * @example
 * const obj1 = { name: 'Jonas', age: 29, occupation: null };
 * const obj2 = { name: 'Joao', age: 30, occupation: 'Developer', city: undefined };
 * const obj3 = { name:'Joao', age: 30, occupation: 'Developer', address: {city: undefined, zip: '12345'}};
 *
 * cleanObject(obj1);
 * // => { name: 'Jonas', age: 29 }
 *
 * cleanObject(obj2);
 * // => { name: 'Joao', age: 30, occupation: 'Developer' }
 *
 * cleanObject(obj3, true);
 * // => { name: 'Joao', age: 30, occupation: 'Developer', address: { zip: '12345' } }
 */
export function cleanObject(obj: object, nested: boolean = false): object {
	if (!isValidObject(obj)) return {};

	if (!nested) {
		for (const [key, value] of Object.entries(obj)) {
			if (value === null || value === undefined) Reflect.deleteProperty(obj, key);
		}
	}

	if (nested) deepCleanObject(obj);

	return obj;
}

/**
 * Creates a deep copy of an object, ensuring that nested objects are also copied.
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy
 *
 * @export
 * @param {object} obj - The object to be deeply copied.
 * @returns {object} -  A new object that is a deep copy of the provided object, or an empty object if the input is not a valid object.
 *
 * @example
 * const obj1 = {
 *   name: 'Jonas',
 *   age: 29,
 *   occupation: 'Developer',
 *   nested: { name: 'Joao', age: 30, occupation: 'Designer', city: 'Porto' },
 * };
 *
 *  deepCopyObject(obj1);
 * // => { name: 'Jonas', age: 29, occupation: 'Developer', nested: { name: 'Joao', age: 30, occupation: 'Designer', city: 'Porto' } }
 */
export function deepCopyObject(obj: object): object {
	if (isValidObject(obj)) return JSON.parse(JSON.stringify(obj));
	else return {};
}

/**
 * Groups an array of objects by the specified key. The function uses the key from each object to group them into an object where
 * the keys are the unique values of the given key, and the values are arrays of objects that share that key value.
 *
 * @export
 * @template {object} T - The type of the objects in the array.
 * @template {keyof T} K - The key of the object to group by.
 * @param {T[]} objects - The array of objects to be grouped.
 * @param {K} key - The key in the object to group by.
 * @returns {object} - An object where the keys are the unique values of the specified key, and the values are arrays of objects
 * that have the corresponding key value.
 *
 * @example
 * const obj1 = [
 *   { name: 'Jonas', age: 29, occupation: 'Developer' },
 *   { name: 'Jonas1', age: 29, occupation: 'Developer' },
 *   { name: 'Jonas2', age: 30, occupation: 'Designer' },
 *   { name: 'Jonas3', age: 30, occupation: 'Developer' },
 *   { name: 'Joao', age: 30, occupation: 'Designer' },
 *   { name: 'Joao1', age: 30, occupation: 'Developer' },
 *   { name: 'Joao2', age: 30, occupation: 'Designer' },
 *   { name: 'Joao3', age: 30, occupation: 'Developer' },
 *   { name: 'Joao4', age: 30, occupation: 'Designer' },
 * ];
 *
 * groupByKeyObjects(obj1, 'occupation');
 *
 * // Output:
 * // {
 * //   Developer: [
 * //     { name: 'Jonas', age: 29, occupation: 'Developer' },
 * //     { name: 'Jonas1', age: 29, occupation: 'Developer' },
 * //     { name: 'Jonas3', age: 30, occupation: 'Developer' },
 * //     { name: 'Joao1', age: 30, occupation: 'Developer' },
 * //     { name: 'Joao3', age: 30, occupation: 'Developer' }
 * //   ],
 * //   Designer: [
 * //     { name: 'Jonas2', age: 30, occupation: 'Designer' },
 * //     { name: 'Joao', age: 30, occupation: 'Designer' },
 * //     { name: 'Joao2', age: 30, occupation: 'Designer' },
 * //     { name: 'Joao4', age: 30, occupation: 'Designer' }
 * //   ]
 * // }
 */
export function groupByKeyObjects<T extends object, K extends keyof T>(objects: T[], key: K): T {
	if (!isValidObject(objects)) return {} as T;

	const result: { [key: string]: object[] } = {};

	for (const obj of objects) {
		const descriptor = Object.getOwnPropertyDescriptor(obj, key);
		if (descriptor !== undefined) {
			const keyValue = descriptor.value;

			if (!result[keyValue]) {
				result[keyValue] = [];
				result[keyValue].push(obj);
			} else result[keyValue].push(obj);
		}
	}

	return result as T;
}

/**
 * Retrieves a nested value from an object using a given path array.
 *
 * Traverses the object following the keys in the `path` array, if any key along the path is missing, returns `undefined`
 *
 * @export
 * @template {object} T - The type of the input object.
 * @template U - The expected type of the value at the end of the path.
 * @param {T} obj - The object to retrieve the nested value from.
 * @param {string[]} path - An array of keys representing the path to the desired nested value.
 * @returns {U} The value found at the specified path, or `undefined` if the path is invalid but not empty.
 *
 * @example
 *
 * const data = {
 *	user: {
 *		name: 'Jonas',
 *		address: {
 *			street: 'Rua Penalves',
 *			city: 'Povoa de Varzim',
 *		 },
 *	 },
 * };
 *
 * nestedValue(data, ['user', 'address', 'street']); // => Rua Penalves
 * nestedValue(data, ['user', 'address', 'city']); // => Povoa de Varzim
 * nestedValue(data, ['user', 'name']); // => Jonas
 * nestedValue(data, ['user', 'address', 'city', 'postalcode']); // => undefined
 */
export function nestedValue<T extends object, U>(obj: T, path: string[]): U {
	if (!isValidObject(obj) || !isValidArray(path)) return {} as U;

	return path.reduce<any>((acc, key) => {
		if (isValidObject(acc) && key in acc) return acc[key];

		return undefined;
	}, obj);
}

/**
 * Recursively retrieves all keys (including nested keys) from an object.
 * This function traverses the object deeply and collects keys from all levels of nesting,
 * including the top-level keys as well as keys from nested objects.
 *
 * @export
 * @template {object} T - The type of the object.
 * @template {keyof T} K - The type of the keys in the object.
 * @param {T} obj - The object to extract the keys from.
 * @returns {Array<K>} - An array of keys from the object, including keys from nested objects.
 *
 * @example
 * const p1 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 *
 * nestedKeys(p1); // => ['person', 'name', 'address', 'city', 'road', 'city', 'IBAN', 'pw']
 *
 */
export function nestedKeys<T extends object, K extends keyof T>(obj: T): Array<K> {
	const topLevelKeys = new Array<K>();

	for (const topLevelKey of Object.keys(obj)) {
		topLevelKeys.push(topLevelKey as K);

		const value = obj[topLevelKey as K];

		if (isValidObject(value) && !Array.isArray(value)) {
			const nestKeys = nestedKeys(value as object);

			for (const nestedKey of nestKeys) topLevelKeys.push(nestedKey);
		}
	}

	return topLevelKeys;
}

/**
 * Compares two objects and returns their common keys (intersection) at all levels of nesting.
 * The function recursively collects all the keys from both objects, including nested keys,
 * and finds the keys that exist in both objects.
 *
 * If `duplicates` is set to `true`, it returns an array that includes duplicate keys.
 * If `duplicates` is set to `false`, it returns a set with unique intersection keys.
 *
 * Note: A ∩ B = { x ∊ A and x ∊ B }
 *
 * Docs : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection
 *
 * @export
 * @template {object} T - The type of the first object.
 * @template {object} U - The type of the second object.
 * @param {T} obj1 - The first object to compare.
 * @param {U} obj2 - The second object to compare.
 * @param {boolean} [duplicates=false] - Whether or not to allow duplicate keys in the result.
 * @returns {(Set<keyof T & keyof U> | Array<keyof T & keyof U>)} - A Set or Array containing the intersection of keys between the two objects.
 *
 * @example
 *
 * const p1 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 *
 * const p2 = {
 *  person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
 *	data: { IBAN: 22334455, pw: 'test1' },
 *	name: 'Jonas',
 * };
 *
 * deepCompareKeysIntersection(p1, p2); // => {'person', 'name', 'address', 'city', 'IBAN', 'pw'}
 *
 * deepCompareKeysIntersection(p1, p2, true);
 * // => ['person', 'name', 'address', 'city', 'city', 'IBAN', 'pw', 'person', 'name', 'address', 'city', 'IBAN', 'pw', 'name']
 */
export function deepCompareKeysIntersection<T extends object, U extends object>(
	obj1: T,
	obj2: U,
	duplicates: boolean = false
): Set<keyof T & keyof U> | Array<keyof T & keyof U> {
	if (!isValidObject(obj1) || !isValidObject(obj2)) return [];

	const allKeys1 = nestedKeys(obj1) as Array<keyof T & keyof U>;
	const allKeys2 = nestedKeys(obj2) as Array<keyof T & keyof U>;

	if (!duplicates) {
		const set1 = new Set(allKeys1);
		const set2 = new Set(allKeys2);

		return set1.intersection(set2);
	}

	const duplicatedIntersection = [
		...allKeys1.filter((key) => allKeys2.includes(key)),
		...allKeys2.filter((key) => allKeys1.includes(key)),
	];

	return duplicatedIntersection;
}

/**
 * Compares two objects and returns the symmetric difference of their keys (keys that are in one object but not the other).
 * The function recursively collects all the keys from both objects, including nested keys,
 * and finds the keys that are unique to each object (i.e., they do not exist in both objects).
 *
 * If `duplicates` is set to `true`, it returns an array that includes duplicate keys.
 * If `duplicates` is set to `false`, it returns a set with unique keys from the symmetric difference.
 *
 * Note: A ⊖ B = ( A ∖ B ) ∪ ( B ∖ A)
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference
 *
 * @export
 * @template {object} T - The type of the first object.
 * @template {object} U - The type of the second object.
 * @param {T} obj1 - The first object to compare.
 * @param {U} obj2 - The second object to compare.
 * @param {boolean} [duplicates=false] - Whether or not to allow duplicate keys in the result.
 * @returns {(Set<keyof T | keyof U> | Array<keyof T | keyof U>)} - A Set or Array containing the symmetric difference of keys between the two objects.
 *
 * @example
 *
 * const p1 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 *
 * const p2 = {
 *  person: { name: 'Jonas', address: { city: 'Povoa de varzim' } },
 *	data: { IBAN: 22334455, pw: 'test1', email: 'bbb@gmail.com' },
 *	name: 'Jonas',
 *  email: 'aaa@gmail.com',
 * };
 *
 * deepCompareKeysSymmetricDifference(p1, p2); // => {'road', 'data', 'email'}
 *
 * deepCompareKeysSymmetricDifference(p1, p2, true); // => ['road', 'data', 'email', 'email']
 */
export function deepCompareKeysSymmetricDifference<T extends object, U extends object>(
	obj1: T,
	obj2: U,
	duplicates: boolean = false
): Set<keyof T | keyof U> | Array<keyof T | keyof U> {
	if (!isValidObject(obj1) || !isValidObject(obj2)) return [];

	const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
	const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

	if (!duplicates) {
		const set1 = new Set(allKeys1);
		const set2 = new Set(allKeys2);

		return set1.symmetricDifference(set2);
	}

	const duplicatedSymmetricDifference = [
		...allKeys1.filter((key) => !allKeys2.includes(key)),
		...allKeys2.filter((key) => !allKeys1.includes(key)),
	];

	return duplicatedSymmetricDifference;
}

/**
 * Compares two objects and checks if the keys of the first object (obj1) are a superset of the keys of the second object (obj2).
 * A superset means that all the keys in the second object (obj2) are also present in the first object (obj1).
 * The function recursively collects all the keys from both objects, including nested keys,
 * and verifies whether all keys from the second object are also present in the first object.
 *
 * If `duplicates` is set to `true`, it checks for the presence of duplicate keys as well.
 * If `duplicates` is set to `false`, it checks only the unique keys.
 *
 * Note: A ⊇ B ⇔ ∀x ∊ B , x ∊ A
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSupersetOf
 *
 * @export
 * @template {object} T - The type of the first object.
 * @template {object} U - The type of the second object.
 * @param {T} obj1 - The first object to compare (the potential superset).
 * @param {U} obj2 - The second object to compare (the potential subset).
 * @param {boolean} [duplicates=false] - Whether or not to allow duplicate keys in the comparison.
 * @returns {boolean} - Returns `true` if all keys in `obj2` are present in `obj1` (i.e., `obj1` is a superset of `obj2`), otherwise returns `false`.
 *
 * @example
 *
 * const p1 = {
 *	person: {
 *		name: 'Jonas',
 *		address: { city: 'Povoa de varzim', road: 'Penalves', email: 'bbb@gmail.com' },
 *		city: 'Povoa de varzim',
 *	},
 *	IBAN: 22334455,
 *	pw: 'test1',
 *	email: 'aaa@gmail.com',
 * };
 *
 * const p2 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 *
 * deepCompareKeysIsSupersetOf(p1, p2); // => true
 * deepCompareKeysIsSupersetOf(p2, p1); // => false
 */
export function deepCompareKeysIsSupersetOf<T extends object, U extends object>(
	obj1: T,
	obj2: U,
	duplicates: boolean = false
): boolean {
	if (!isValidObject(obj1) || !isValidObject(obj2)) return false;

	const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
	const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

	if (!duplicates) {
		const set1 = new Set(allKeys1);
		const set2 = new Set(allKeys2);

		return set1.isSupersetOf(set2);
	}

	const diff = allKeys2.filter((key) => !allKeys1.includes(key));

	return diff.length === 0;
}

/**
 * Compares two objects and checks if the keys of the first object (`obj1`) are a subset of the keys of the second object (`obj2`).
 * A subset means that all the keys in the first object (`obj1`) must also be present in the second object (`obj2`).
 * This function includes nested keys when comparing the objects.
 *
 * If `duplicates` is set to `true`, the function checks for duplicate keys as well.
 * If `duplicates` is set to `false`, only unique keys are checked.
 *
 * Note: A ⊆ B ⇔ ∀x ∊ A , x ∊ B
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf
 *
 * @export
 * @template {object} T - The type of the first object (`obj1`).
 * @template {object} U - The type of the second object (`obj2`).
 * @param {T} obj1 - The first object to compare (the potential subset).
 * @param {U} obj2 - The second object to compare (the potential superset).
 * @param {boolean} [duplicates=false] - Whether or not to allow duplicate keys in the comparison.
 * @returns {boolean} - Returns `true` if all keys in `obj1` are present in `obj2` (i.e., `obj1` is a subset of `obj2`), otherwise returns `false`.
 *
 * @example
 *
 * const p1 = {
 *	person: {
 *		name: 'Jonas',
 *		address: { city: 'Povoa de varzim', road: 'Penalves', email: 'bbb@gmail.com' },
 *		city: 'Povoa de varzim',
 *	},
 *	IBAN: 22334455,
 *	pw: 'test1',
 *	email: 'aaa@gmail.com',
 * };
 *
 * const p2 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 *
 * deepCompareKeysIsSubsetOf(p2, p1); // => true
 * deepCompareKeysIsSubsetOf(p1, p2); // => false
 */
export function deepCompareKeysIsSubsetOf<T extends object, U extends object>(
	obj1: T,
	obj2: U,
	duplicates: boolean = false
): boolean {
	if (!isValidObject(obj1) || !isValidObject(obj2)) return false;

	const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
	const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

	if (!duplicates) {
		const set1 = new Set(allKeys1);
		const set2 = new Set(allKeys2);
		return set1.isSubsetOf(set2);
	}

	const diff = allKeys1.filter((key) => !allKeys2.includes(key));

	return diff.length === 0;
}

/**
 * Compares two objects and returns the keys that are present in one object but not in the other.
 * The difference is computed as (A \ B) ∪ (B \ A), meaning keys that are in `obj1` but not in `obj2` and keys that are in `obj2` but not in `obj1`.
 * This function includes nested keys when comparing the objects.
 *
 * If `duplicates` is set to `true`, the function checks for duplicate keys as well.
 * If `duplicates` is set to `false`, only unique keys are considered.
 *
 * Note: A ∖ B = { x ∊ A ∣ x ∉ B }
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference
 *
 * @export
 * @template {object} T - The type of the first object (`obj1`).
 * @template {object} U - The type of the second object (`obj2`).
 * @param {T} obj1 - The first object to compare (first set of keys).
 * @param {U} obj2 - The second object to compare (second set of keys).
 * @param {boolean} [duplicates=false] - Whether or not to allow duplicate keys in the comparison.
 * @returns {Set<keyof T | keyof U> | Array<keyof T | keyof U>} - Returns a `Set` or `Array` of keys that are present in either `obj1` or `obj2`, but not both.
 *
 * - If `duplicates` is `false`, it returns a `Set` of the unique keys present in `obj1` or `obj2`, but not in both.
 * - If `duplicates` is `true`, it returns an `Array` of all the keys, including duplicates, present in either `obj1` or `obj2`, but not in both.
 *
 * @example
 *
 * const p1 = {
 *	person: {
 *		name: 'Jonas',
 *		address: { city: 'Povoa de varzim', road: 'Penalves', email: 'bbb@gmail.com' },
 *		city: 'Povoa de varzim',
 *	},
 *	IBAN: 22334455,
 *	pw: 'test1',
 *	email: 'aaa@gmail.com',
 * job: 'developer',
 * data: { email: 'bbb@gmail.com', job: 'designer' },
 * };
 *
 * const p2 = {
 *	person: { name: 'Jonas', address: { city: 'Povoa de varzim', road: 'Penalves' }, city: 'Povoa de varzim' },
 *	IBAN: 22334455,
 *	pw: 'test1',
 * };
 * deepCompareKeysDifference(p1, p2); // => {'email', 'job', 'data'}
 * deepCompareKeysDifference(p1, p2, true); // => ['email', 'email', 'job', 'data', 'email', 'job']
 */
export function deepCompareKeysDifference<T extends object, U extends object>(
	obj1: T,
	obj2: U,
	duplicates: boolean = false
): Set<keyof T | keyof U> | Array<keyof T | keyof U> {
	if (!isValidObject(obj1) || !isValidObject(obj2)) return [];

	const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
	const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

	if (!duplicates) {
		const set1 = new Set(allKeys1);
		const set2 = new Set(allKeys2);

		return set1.difference(set2);
	}

	const diff = allKeys1.filter((key) => !allKeys2.includes(key));

	return diff;
}

/**
 * Recursively compares two values (objects, arrays, maps, sets and dates) for deep equality.
 *
 * Supports nested structures, including arrays and plain objects.
 * Returns `true` if both inputs are deeply equal, `false` otherwise.
 *
 * @template T - The type of the values being compared.
 * @template {keyof T} K - The union of keys of type T.
 * @param {T} var1 - The first value to compare.
 * @param {T} var2 - The second value to compare.
 * @returns {boolean} - `true` if the two values are deeply equal.
 *
 * @example
 *
 * deepCompare([1, 2], [1, 2]) // => true
 * deepCompare({ a: [1] }, { a: [2] }) // => false
 * deepCompare(new Set([1, 2]), new Set([2, 1])); // true
 * deepCompare(new Map([['a', 1]]), new Map([['a', 1]])); // true
 *
 * const p1 = { person: { name: 'Jonas', address: { city: 'Povoa de varzim' } } };
 * const p2 = { person: { name: 'Jonas', address: { city: 'Povoa de varzim' } } };
 * deepCompare(p1, p2); // => true;
 */
export function deepCompare<T, K extends keyof T>(var1: T, var2: T): boolean {
	if (var1 === var2) return true;

	if (typeof var1 !== 'object' || var1 === null || typeof var2 !== 'object' || var2 === null) return false;

	// Arrays
	if (Array.isArray(var1) && Array.isArray(var2)) {
		if (var1.length !== var2.length) return false;

		for (let i = 0; i < var1.length; i++) if (!deepCompare(var1[i], var2[i])) return false;

		return true;
	}

	if (Array.isArray(var1) || Array.isArray(var2)) return false;

	// Objects
	const keysVar1 = Object.keys(var1) as K[];
	const keysVar2 = Object.keys(var2) as K[];

	if (keysVar1.length !== keysVar2.length) return false;

	for (const key of keysVar1) {
		if (!keysVar2.includes(key)) return false;

		if (!deepCompare(var1[key], var2[key])) return false;
	}

	// Maps
	if (var1 instanceof Map && var2 instanceof Map) {
		if (var1.size !== var2.size) return false;

		for (const [key, val] of var1) if (!var2.has(key) || !deepCompare(val, var2.get(key))) return false;

		return true;
	}

	// Sets
	if (var1 instanceof Set && var2 instanceof Set) {
		if (var1.size !== var2.size) return false;

		for (const val of var1) if (![...var2].some((other) => deepCompare(val, other))) return false;

		return true;
	}

	// Dates
	if (var1 instanceof Date && var2 instanceof Date) return var1.getTime() === var2.getTime();

	return true;
}
