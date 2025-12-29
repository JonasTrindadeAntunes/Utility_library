/**
 * Checks if all provided arguments are valid Date objects.
 *
 * Iterates over each date passed as an argument and verifies that:
 * - It is an instance of the Date class
 * - It represents a valid date
 *
 * @param {...Date[]} dates - One or more Date objects to validate.
 * @returns {boolean} - Returns `true` if all dates are valid, otherwise `false`.
 */
function isValidDate(...dates: Date[]): boolean {
	return dates.every((date) => date instanceof Date && !isNaN(date.getTime()));
}

/**
 * Validates if the given values are finite integers.
 *
 * @param {number[]} values - The values to validate.
 * @returns {boolean} - Returns `true` if all values are valid finite integers, otherwise `false`.
 */
function isValidInteger(...values: number[]): boolean {
	return values.every((value) => typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value));
}

/**
 * Determines whether a given year is a leap year.
 *
 * @export
 * @param {?(number | string | Date)} [param] - The input year.
 *   - If a string, it should represent a valid date string or valid numerical year.
 *   - If a number, it should be a valid year.
 *   - If a `Date` object, the function extracts the year from it.
 * @returns {boolean} - Returns `true` if the given year is a leap year, otherwise `false`.
 */
export function isLeapYear(param?: number | string | Date): boolean {
	if (param === undefined || param === null) return false;

	if (typeof param === 'number') return param % 4 === 0 && (param % 100 !== 0 || param % 400 === 0);

	if (typeof param === 'string' && param.length !== 0) {
		const newDate = new Date(param);
		const year = newDate.getFullYear();
		return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
	}

	if (param instanceof Date)
		return param.getFullYear() % 4 === 0 && (param.getFullYear() % 100 !== 0 || param.getFullYear() % 400 === 0);

	return false;
}

/**
 * Calculates the absolute difference in days between two dates.
 *
 * @export
 * @param {Date} date1 - The first date.
 * @param {Date} date2 - The second date.
 * @returns {number} - The number of full days between the two dates, rounded up.
 *
 * @example
 * const date1 = new Date('2025-04-01');
 * const date2 = new Date('2025-04-05');
 * differenceBetweenDates(date1, date2); // => 4
 *
 * @example
 * const date1 = new Date('2025-04-10');
 * const date2 = new Date('2025-04-08');
 * differenceBetweenDates(date1, date2); // => 2
 */
export function differenceBetweenDates(date1: Date, date2: Date): number {
	if (!isValidDate(date1, date2)) return 0;

	const timeDifference = Math.abs(date2.getTime() - date1.getTime()); // Calculate the absolute difference in milliseconds

	return Math.ceil(timeDifference / (1000 * 3600 * 24)); // 1000 * 3600 * 24 = 86,400,000 milliseconds in one day
}

/**
 * Calculates the week number of the year for a given date.
 *
 * - If `iso` is `false` (default), weeks start on **Sunday** and the first week starts on January 1st.
 * - If `iso` is `true`, returns the **ISO 8601 week number**:
 *   - Weeks start on **Monday**
 *   - Week 1 is the one containing the **first Thursday** of the year
 *
 * @export
 * @param {Date} date - The date for which to determine the week number.
 * @param {boolean} [iso=false] - If true, returns the ISO 8601 week number.
 *   If false, returns the week number based on the local date.
 * @returns {number} - The week number of the year (1–53), or `0` if the date is invalid.
 *
 * @example
 * weekNumber(new Date('2025-01-01')); // => 1
 * weekNumber(new Date('2025-12-31')); // => 53
 *
 * weekNumber(new Date('2025-01-01'), true); // => 1 (ISO week)
 * weekNumber(new Date('2025-12-28'), true); // => 52 (ISO week - Dec 28 is part of the last week of 2025)
 * weekNumber(new Date('2025-12-31'), true); // => 1 (ISO week - Dec 31 is part of the first week of 2026)
 */
export function weekNumber(date: Date, iso: boolean = false): number {
	if (!isValidDate(date)) return 0;

	if (iso) {
		const newDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

		const dayNumber = newDate.getUTCDay() || 7; // Make Sunday = 7
		newDate.setUTCDate(newDate.getUTCDate() + 4 - dayNumber); // Adjust to Thursday of the week

		const startOfYear = new Date(Date.UTC(newDate.getUTCFullYear(), 0, 1));

		const differenceInMs = newDate.getTime() - startOfYear.getTime();

		const differenceInDays = Math.floor(differenceInMs / (1000 * 60 * 60 * 24)) + 1; // Convert milliseconds to days and offset by 1

		const weekNumberISO = Math.ceil(differenceInDays / 7);

		return weekNumberISO;
	}

	const startOfYear = new Date(date.getFullYear(), 0);

	const differenceInMs = date.getTime() - startOfYear.getTime();

	const differenceInDays = Math.floor(differenceInMs / (1000 * 60 * 60 * 24)); // Convert milliseconds to days

	const weekNumber = Math.floor(differenceInDays / 7) + 1;

	return weekNumber;
}

/**
 * Adds a specified number of seconds, minutes, hours, days, months and years to a given date.
 *
 * - If `utc` is `false` (default), values are added using **local time** methods.
 * - If `utc` is `true`, values are added using **UTC-based** methods.
 *
 * @export
 * @param {Date} date - The initial date.
 * @param {number} [seconds=0] - The number of seconds to add.
 * @param {number} [minutes=0] - The number of minutes to add.
 * @param {number} [hours=0] - The number of hours to add.
 * @param {number} [days=0] - The number of days to add.
 * @param {number} [months=0] - The number of months to add.
 * @param {number} [years=0] - The number of years to add.
 * @param {boolean} [utc=false] - Whether to use UTC methods for date manipulation.
 * @returns {(Date | boolean)} - The resulting date after adding the specified values or `false` if invalid input.
 *
 * @example
 * // Local time
 * const initialDate = new Date('2025-04-22T14:30:00');
 *
 * addToDate(initialDate, 0, 0, 5, 0, 0, 0)); // Add 5 hours => 2025-04-22T19:30:00
 *
 * addToDate(initialDate, 0, 0, 0, 10, 0, 0); // Add 10 days => 2025-05-02T14:30:00
 *
 * addToDate(initialDate, 0, 0, 0, 0, 2, 0); // Add 2 months => 2025-06-22T14:30:00
 *
 * addToDate(initialDate, 0, 0, 3, 7, 1, 0); // Add 3 hours, 7 days, and 1 month => 2025-05-29T17:30:00
 *
 * // Using UTC mode
 * const initialDate = new Date('2025-04-22T14:30:00Z');
 *
 * Portugal GMT+0100
 *
 * addToDate(initialDate, 0, 0, 5, 0, 0, 0, true); // Add 5 hours => 2025-04-22T20:30:00
 *
 * addToDate(initialDate, 0, 0, 0, 10, 0, 0, true); // Add 10 days => 2025-05-02T15:30:00
 *
 * addToDate(initialDate, 0, 0, 0, 0, 2, 0, true); // Add 2 months => 2025-06-22T15:30:00
 *
 * addToDate(initialDate, 0, 0, 3, 7, 1, 0, true); // Add 3 hours, 7 days, and 1 month => 2025-05-29T18:30:00
 */
export function addToDate(
	date: Date,
	seconds: number = 0,
	minutes: number = 0,
	hours: number = 0,
	days: number = 0,
	months: number = 0,
	years: number = 0,
	utc: boolean = false
): Date | boolean {
	if (!isValidDate(date)) return false;
	if (!isValidInteger(seconds, minutes, hours, days, months, years)) return false;
	if (seconds < 0 || minutes < 0 || hours < 0 || days < 0 || months < 0 || years < 0) return false;

	if (utc) {
		const newDate = new Date(date);

		if (seconds != 0) newDate.setUTCSeconds(newDate.getUTCSeconds() + seconds);

		if (minutes !== 0) newDate.setUTCMinutes(newDate.getUTCMinutes() + minutes);

		if (hours !== 0) newDate.setUTCHours(newDate.getUTCHours() + hours);

		if (days !== 0) newDate.setUTCDate(newDate.getUTCDate() + days);

		if (months !== 0) newDate.setUTCMonth(newDate.getUTCMonth() + months);

		if (years !== 0) newDate.setUTCFullYear(newDate.getUTCFullYear() + years);

		return newDate;
	}

	const newDate = new Date(date);

	if (seconds !== 0) newDate.setSeconds(newDate.getSeconds() + seconds);

	if (minutes !== 0) newDate.setMinutes(newDate.getMinutes() + minutes);

	if (hours !== 0) newDate.setHours(newDate.getHours() + hours);

	if (days !== 0) newDate.setDate(newDate.getDate() + days);

	if (months !== 0) newDate.setMonth(newDate.getMonth() + months);

	if (years !== 0) newDate.setFullYear(newDate.getFullYear() + years);

	return newDate;
}

/**
 * Checks if two `Date` objects represent the same calendar day.
 *
 * - If `utc` is `false` (default), comparison is based on **local time**.
 * - If `utc` is `true`, comparison is based on **UTC date components**.
 *
 * @export
 * @param {Date} date1 - The first date to compare.
 * @param {Date} date2 - The second date to compare.
 * @param {boolean} [utc=false] - Whether to compare using UTC time.
 * @returns {boolean} - `true` if both dates fall on the same calendar day, otherwise `false`.
 *
 * @example
 * // Local time comparison
 * const date1 = new Date("2025-04-22T00:00:00");
 * const date2 = new Date("2025-04-22T23:59:59");
 *
 * isSameDay(date1, date2); // => true
 *
 * // UTC time comparison
 *
 * const date1 = new Date("2025-04-22T00:00:00Z");
 * const date2 = new Date("2025-04-22T23:59:59Z");
 *
 * isSameDay(date1, date2, true); // => true
 */
export function isSameDay(date1: Date, date2: Date, utc: boolean = false): boolean {
	if (!isValidDate(date1, date2)) return false;

	if (utc) {
		return (
			date1.getUTCFullYear() === date2.getUTCFullYear() &&
			date1.getUTCMonth() === date2.getUTCMonth() &&
			date1.getUTCDate() === date2.getUTCDate()
		);
	}

	return (
		date1.getFullYear() === date2.getFullYear() &&
		date1.getMonth() === date2.getMonth() &&
		date1.getDate() === date2.getDate()
	);
}

/**
 * Returns the number of days in a given month of a specific year.
 *
 * @export
 * @param {number} year - The full year
 * @param {number} month - The month
 * @returns {number} - The number of days in the specified month and year.
 *
 * @example
 * daysInMonth(2025, 2); // => 28 (February in a non-leap year)
 * daysInMonth(2024, 2); // => 29 (February in a leap year)
 * daysInMonth(2025, 12); // => 31 (December)
 */
export function daysInMonth(year: number, month: number): number {
	if (!isValidInteger(year, month) || year < 0 || month < 1 || month > 12) return 0;

	return new Date(year, month, 0).getDate();
}

/**
 * Subtracts a specified number of days from a given date.
 *
 * - If `utc` is `false` (default), subtraction is done using **local time**.
 * - If `utc` is `true`, subtraction is done using **UTC methods**.
 *
 * @export
 * @param {Date} date - The date from which days will be subtracted.
 * @param {number} days - The number of days to subtract.
 * @param {boolean} [utc=false] - Whether to use UTC methods for subtraction.
 * @returns {(Date | boolean)} - A new `Date` object after subtraction, or `false` if input is invalid.
 *
 * @example
 * // Local time
 * const date = new Date('2025-04-23T00:00:00');
 *
 * subtractDays(date, 5); // => 2025-04-18T00:00:00
 *
 * // UTC time
 * Portugal GMT+0100
 *
 * const dateUTC = new Date('2025-04-23T00:00:00Z');
 * subtractDays(dateUTC, 5, true); // => 2025-04-18T01:00:00
 */
export function subtractDays(date: Date, days: number, utc: boolean = false): Date | boolean {
	if (!isValidDate(date) || !isValidInteger(days)) return false;

	const newDate = new Date(date);

	if (utc) {
		newDate.setUTCDate(newDate.getUTCDate() - days);
		return newDate;
	}

	newDate.setDate(newDate.getDate() - days);

	return newDate;
}

/**
 * Converts a date to a relative time string
 * ("x minutes ago", "y days ago", "x minutes from now","y days from now").
 *
 * @export
 * @param {Date} date - The date to convert to relative time.
 * @returns {string} - A string representing the relative time.
 *
 * @example
 * const date1 = new Date('2025-04-20T10:30:00');
 * convertToRelativeTime(date1); // => "2 days ago"
 *
 * const date2 = new Date('2023-04-20T10:30:00');
 * convertToRelativeTime(date2); // => "2 years ago"
 *
 * const date3 = new Date();
 * convertToRelativeTime(date3); // => "In the present"
 */
export function convertToRelativeTime(date: Date): string {
	if (!isValidDate(date)) return '';

	const currentTime = new Date();
	const differenceInMs = date.getTime() - currentTime.getTime();
	const isFuture = differenceInMs > 0;
	const absDiff = Math.abs(differenceInMs);

	const seconds = Math.floor(absDiff / 1000);
	const minutes = Math.floor(seconds / 60);
	const hours = Math.floor(minutes / 60);
	const days = Math.floor(hours / 24);
	const months = Math.floor(days / 30);
	const years = Math.floor(days / 365);

	const suffix = isFuture ? 'from now' : 'ago';

	if (years > 0) return years === 1 ? `1 year ${suffix}` : `${years} years ${suffix}`;
	if (months > 0) return months === 1 ? `1 month ${suffix}` : `${months} months ${suffix}`;
	if (days > 0) return days === 1 ? `1 day ${suffix}` : `${days} days ${suffix}`;
	if (hours > 0) return hours === 1 ? `1 hour ${suffix}` : `${hours} hours ${suffix}`;
	if (minutes > 0) return minutes === 1 ? `1 minute ${suffix}` : `${minutes} minutes ${suffix}`;
	if (seconds > 0) return seconds === 1 ? `1 second ${suffix}` : `${seconds} seconds ${suffix}`;

	return 'In the present'; // Time difference less than a second
}

/**
 * Returns the date representing the first day of the month.
 *
 * - If `utc` is `false` (default), returns the first day in **local time**.
 * - If `utc` is `true`, returns the first day using **UTC time**.
 *
 * @export
 * @param {Date} date - The input date.
 * @param {boolean} [utc=false] - Whether to use UTC mode.
 * @returns {(Date | boolean)} - A new Date object representing the first day of the month, or false if input is invalid.
 *
 * @example
 * // Local time
 * const date = new Date('2025-04-22T14:30:00');
 * firstDayOfMonth(date); // => 2025-04-01T00:00:00
 *
 * // UTC time
 * Portugal GMT+0100
 *
 * const date = new Date('2025-04-22T14:30:00Z');
 * firstDayOfMonth(date, true); // => 2025-04-01T01:00:00.00
 */
export function firstDayOfMonth(date: Date, utc: boolean = false): Date | boolean {
	if (!isValidDate(date)) return false;

	if (utc) return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 0, 0, 0, 0));

	const firstDay = new Date(date);
	firstDay.setDate(1);
	firstDay.setHours(0, 0, 0, 0);

	return firstDay;
}

/**
 * Returns the date representing the last day of the month.
 *
 * - If `utc` is `false` (default), returns the last day in **local time**.
 * - If `utc` is `true`, returns the last day using **UTC time**.
 *
 * @export
 * @param {Date} date - The input date.
 * @param {boolean} [utc=false] - Whether to calculate the date using UTC.
 * @returns {(Date | boolean)} A new `Date` object representing the last day of the month, or `false` if input is invalid.
 *
 * @example
 * // Local time
 * const date = new Date('2025-04-22T14:30:00');
 * lastDayOfMonth(date); // => 2025-04-30T00:00:00.00
 *
 * // UTC time
 * Portugal GMT+0100
 *
 * const date = new Date('2025-04-22T14:30:00Z');
 * lastDayOfMonth(date, true); // => 2025-04-30T01:00:00.00
 */
export function lastDayOfMonth(date: Date, utc: boolean = false): Date | boolean {
	if (!isValidDate(date)) return false;

	if (utc) return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0, 0, 0, 0, 0));

	const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0); // 0 means the last day of the previous month

	lastDay.setHours(0, 0, 0, 0);

	return lastDay;
}

/**
 * Checks if the given date falls on a weekend (Saturday or Sunday).
 * Optionally checks if the given date falls on a weekend (Saturday or Sunday) in UTC time.
 *
 * @export
 * @param {Date} date - The date to check.
 * @param {boolean} [utc=false] - If true, checks the weekend status in UTC time. If false, checks in local time.
 * @returns {boolean} - True if it's a weekend (Saturday or Sunday), false otherwise.
 *
 * @example
 * // Local time
 * isWeekend(new Date("2025-04-19")); // => true (Saturday)
 * isWeekend(new Date('2025-04-20')); // => true (Sunday)
 * isWeekend(new Date("2025-04-21")); // => false (Monday)
 *
 * // UTC time
 * isWeekend(new Date("2025-04-19T00:00:00Z"), true); // => true (Saturday)
 * isWeekend(new Date('2025-04-20T00:00:00Z'), true); // => true (Sunday)
 * isWeekend(new Date("2025-04-21T00:00:00Z"), true); // => false (Monday)
 */
export function isWeekend(date: Date, utc: boolean = false): boolean {
	if (!isValidDate(date)) return false;

	if (utc) {
		const day = date.getUTCDay();
		return day === 0 || day === 6; // Sunday = 0, Saturday = 6
	}

	const day = date.getDay();
	return day === 0 || day === 6; // JavaScript `getDay()` Sunday = 0 and Saturday = 6.
}

/**
 * Checks if a given string can be parsed into a valid Date.
 *
 * @export
 * @param {string} str - The input date string.
 * @returns {boolean} - True if the string is a valid date, false otherwise.
 *
 * @example
 * isValidDateString("2025-04-22"); // => true
 * isValidDateString("04/22/2025"); // => true
 * isValidDateString("invalid-date"); // => false
 */
export function isValidDateString(str: string): boolean {
	const date = new Date(str);
	return isValidDate(date);
}

/**
 * Checks if a string is a valid ISO 8601 date.
 * Supports formats like:
 * - YYYY-MM-DD
 * - YYYY-MM-DDTHH:mm:ss
 * - YYYY-MM-DDTHH:mm:ss.sss
 * - YYYY-MM-DDTHH:mm:ssZ
 * - YYYY-MM-DDTHH:mm:ss.sssZ
 * - YYYY-MM-DDTHH:mm:ss±HH:MM
 * - YYYY-MM-DDTHH:mm:ss.sss±HH:MM
 *
 * @export
 * @param {string} strDate - The input ISO 8601 date string.
 * @returns { boolean} - True if the string is a valid ISO date, false otherwise.
 *
 * @example
 *
 * Valid examples:
 * isValidISODateString('2025-04-22'); // => true
 * isValidISODateString('2025-04-22T14:30:20'); // => true
 * isValidISODateString('2025-04-22T14:30:00.123'); // => true
 * isValidISODateString('2025-04-22T14:30:00Z'); // => true
 * isValidISODateString('2025-04-22T14:30:00.123Z'); // => true
 * isValidISODateString('2025-04-22T14:30:00+03:00'); // => true
 * isValidISODateString('2025-04-22T14:30:00.123-05:30'); // => true
 */
export function isValidISODateString(strDate: string): boolean {
	// ISO 8601 Date-Time format validation (YYYY-MM-DDTHH:mm:ss.sssZ or YYYY-MM-DDTHH:mm:ss.sss±HH:MM)
	// YYYY = \d{4}
	// MM = \d{2}
	// DD = \d{2}
	// T = T
	// HH = \d{2}
	// MM = \d{2}
	// SS = \d{2}
	// sss = (\.\d{3})?
	// Z = Z
	// ±HH:MM = ([+-]\d{2}:\d{2})?
	// ^ = start of string and $ = end of string. "^.....$" is used to match the whole string, not just a part of it
	// escape slash "\/" and dot "\." in regex
	const iso8601Regex = new RegExp(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2}|Z)?)?$/);

	if (iso8601Regex.test(strDate)) return true;

	return false;
}

/**
 * Function to format the timezone offset in ISO 8601 format (+00:00 or -05:30).
 *
 * @param {Date} date - The Date object to extract timezone offset from.
 * @returns {string} - The formatted UTC offset ("+00:00" or "-05:30").
 */
function formatTimezoneOffset(date: Date): string {
	const pad = (num: number) => String(num).padStart(2, '0');

	const offset = -date.getTimezoneOffset(); //in minutes

	const sign = offset >= 0 ? '+' : '-'; // Determine the sign of the offset

	const hours = pad(Math.floor(Math.abs(offset) / 60));

	const minutes = pad(Math.abs(offset) % 60);

	return `${sign}${hours}:${minutes}`;
}

/**
 * Formats a date object into a string using a given format.
 *
 * Supported tokens:
 * - YYYY: full year (2025)
 * - MM: month (01-12)
 * - DD: day of the month (01-31)
 * - HH: hours (00-23)
 * - mm: minutes (00-59)
 * - ss: seconds (00-59)
 * - Z: timezone offset ("+00:00", "-05:00")
 *
 * @export
 * @param {Date} date - The Date object to format.
 * @param {string} format - The desired format string.
 * @returns {string} - Formatted date string.
 *
 * @example
 * formatDate(new Date("2025-04-22T14:30:00"), "YYYY-MM-DD"); // => 2025-04-22
 * formatDate(new Date("2025-04-22T14:30:00"), "DD/MM/YYYY HH:mm"); // => 22/04/2025 14:30
 * formatDate(new Date("2025-04-22T14:30:45"), "HH:mm:ss"); // => 14:30:45
 *
 * formatDate(new Date('2025-04-22T14:30:00'), 'YYYY-MM-DD'); // => 2025-04-22
 * formatDate(new Date("2025-04-22T14:30:00Z"), "YYYY-MM-DDTHH:mm:ssZ"); // => 2025-04-22T15:30:00+01:00
 */
export function formatDate(date: Date, format: string): string {
	if (!isValidDate(date)) return '';

	const pad = (num: number) => String(num).padStart(2, '0');

	const replacements = new Map<string, string>([
		['YYYY', date.getFullYear().toString()],
		['MM', pad(date.getMonth() + 1)],
		['DD', pad(date.getDate())],
		['HH', pad(date.getHours())],
		['mm', pad(date.getMinutes())],
		['ss', pad(date.getSeconds())],
		['Z', formatTimezoneOffset(date)],
	]);

	let formatted = format;

	for (const [key, value] of replacements) {
		formatted = formatted.replace(key, value);
	}

	return formatted;
}
