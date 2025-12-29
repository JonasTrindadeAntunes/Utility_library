/**
 * Checks whether a given value is a valid CAE code format (Portuguese Economic Activity Code).
 * A valid CAE code consists of exactly 5 numeric digits.
 *
 * @export
 * @param {(string | number)} cae - The CAE code to validate, as a string or number.
 * @returns {boolean} Returns `true` if the value matches the valid CAE format, otherwise `false`.
 *
 * Docs:
 *
 * https://www.ine.pt/ine_novidades/semin/cae/CAE_REV_3.pdf
 *
 * @example
 *
 * isCAE('12345') // => true
 * isCAE(67890) //  => true
 * isCAE('12a45') // => false
 *
 */
export function isCAE(cae: string | number): boolean {
	const regex = /^\d{5}$/;

	if (typeof cae === 'number') return regex.test(cae.toString());

	if (typeof cae === 'string') return regex.test(cae);

	return false;
}
