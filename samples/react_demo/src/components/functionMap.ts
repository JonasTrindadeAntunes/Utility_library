import {
  removeDuplicates,
  commonElements,
  arrayDifference,
  countOccurrences,
  returnDuplicates,
  removeDuplicatesByKeyInArray,
  removeFalsyValues,
  sortArrayByKey,
  groupArrayByKey,
  splitArrayByKeyValue,
  isLeapYear,
  differenceBetweenDates,
  weekNumber,
  addToDate,
  isSameDay,
  daysInMonth,
  subtractDays,
  convertToRelativeTime,
  firstDayOfMonth,
  lastDayOfMonth,
  isWeekend,
  isValidDateString,
  isValidISODateString,
  formatDate,
  isIBAN,
  isPhoneNumberPT,
  isTIN,
  isCAE,
  isValidEmail,
  retry,
  sleep,
  isSecureUrl,
  parseURLToObject,
  serializeObjectToQuery,
  removeQueryParam,
  addQueryParam,
  convertToUrlFriendly,
  parentPathname,
  pathSegments,
  countKeysInObject,
  isObjectEmpty,
  removePropertiesFromObject,
  freezeObject,
  hasObjectKeys,
  objectWithSpecifiedKeys,
  mergeTwoObjects,
  renameKeysOfObject,
  cleanObject,
  deepCopyObject,
  groupByKeyObjects,
  nestedValue,
  nestedKeys,
  deepCompareKeysIntersection,
  deepCompareKeysSymmetricDifference,
  deepCompareKeysIsSupersetOf,
  deepCompareKeysIsSubsetOf,
  deepCompareKeysDifference,
  deepCompare,
  camelCaseToSnakeCase,
  snakeCaseToCamelCase,
  removeDuplicateSpacesAndNormalizes,
  stringToTitleCase,
  replaceAllOcurrencesInString,
  countOccurrencesString,
  decodeStringFromBase64,
  encodeStringToBase64,
  blobToFile,
  fileToBlob,
  urlToFile,
} from "@jonasantunes/utility_lib_miew";

export const functionMap = {
  Strings: {
    camelCaseToSnakeCase: {
      fn: camelCaseToSnakeCase,
      description: "Converts a camelCase string to snake_case.",
    },
    snakeCaseToCamelCase: {
      fn: snakeCaseToCamelCase,
      description: "Converts a snake_case string to camelCase.",
    },
    removeDuplicateSpacesAndNormalizes: {
      fn: removeDuplicateSpacesAndNormalizes,
      description: "Removes duplicate spaces and normalizes a string.",
    },
    stringToTitleCase: {
      fn: stringToTitleCase,
      description: "Converts a string to title case.",
    },
    replaceAllOcurrencesInString: {
      fn: replaceAllOcurrencesInString,
      description: "Replaces all occurrences of a substring in a string.",
    },
    countOccurrencesString: {
      fn: countOccurrencesString,
      description: "Counts occurrences of a substring in a string.",
    },
    decodeStringFromBase64: {
      fn: decodeStringFromBase64,
      description: "Decodes a Base64-encoded string.",
    },
    encodeStringToBase64: {
      fn: encodeStringToBase64,
      description: "Encodes a string to Base64.",
    },
  },
  Arrays: {
    removeDuplicates: {
      fn: removeDuplicates,
      description: "Removes duplicate elements from an array.",
    },
    commonElements: {
      fn: commonElements,
      description: "Finds common elements between two arrays.",
    },
    arrayDifference: {
      fn: arrayDifference,
      description: "Finds the difference between two arrays.",
    },
    countOccurrences: {
      fn: countOccurrences,
      description: "Counts occurrences of each element in an array.",
    },
    returnDuplicates: {
      fn: returnDuplicates,
      description: "Returns duplicate elements from an array.",
    },
    removeDuplicatesByKeyInArray: {
      fn: removeDuplicatesByKeyInArray,
      description: "Removes duplicates in an array by a specific key.",
    },
    removeFalsyValues: {
      fn: removeFalsyValues,
      description: "Removes falsy values from an array.",
    },
    sortArrayByKey: {
      fn: sortArrayByKey,
      description: "Sorts an array by a specific key.",
    },
    groupArrayByKey: {
      fn: groupArrayByKey,
      description: "Groups an array by a specific key.",
    },
    splitArrayByKeyValue: {
      fn: splitArrayByKeyValue,
      description: "Splits an array by a key-value pair.",
    },
  },
  Files: {
    blobToFile: {
      fn: blobToFile,
      description:
        "Converts a Blob object to a File object with a specified file name.",
    },
    fileToBlob: {
      fn: fileToBlob,
      description: "Converts a File object to a Blob object.",
    },
    urlToFile: {
      fn: urlToFile,
      description:
        "Downloads a file from the specified URL and converts it into a `File` object.",
    },
  },
  Objects: {
    countKeysInObject: {
      fn: countKeysInObject,
      description: "Counts the number of keys in an object.",
    },
    isObjectEmpty: {
      fn: isObjectEmpty,
      description: "Checks if an object is empty.",
    },
    removePropertiesFromObject: {
      fn: removePropertiesFromObject,
      description: "Removes specified properties from an object.",
    },
    freezeObject: {
      fn: freezeObject,
      description: "Freezes an object to make it immutable.",
    },
    hasObjectKeys: {
      fn: hasObjectKeys,
      description: "Checks if an object contains specific keys.",
    },
    objectWithSpecifiedKeys: {
      fn: objectWithSpecifiedKeys,
      description: "Creates a new object with specified keys.",
    },
    mergeTwoObjects: {
      fn: mergeTwoObjects,
      description: "Merges two objects into one.",
    },
    renameKeysOfObject: {
      fn: renameKeysOfObject,
      description: "Renames keys in an object.",
    },
    cleanObject: {
      fn: cleanObject,
      description: "Removes undefined or null values from an object.",
    },
    deepCopyObject: {
      fn: deepCopyObject,
      description: "Creates a deep copy of an object.",
    },
    groupByKeyObjects: {
      fn: groupByKeyObjects,
      description: "Groups an array of objects by a specific key.",
    },
    nestedValue: {
      fn: nestedValue,
      description:
        "Retrieves a nested value from an object using a given path array.",
    },
    nestedKeys: {
      fn: nestedKeys,
      description:
        "Recursively retrieves all keys (including nested keys) from an object.",
    },
    deepCompareKeysIntersection: {
      fn: deepCompareKeysIntersection,
      description:
        "Compares two objects and returns their common keys (intersection) at all levels of nesting.",
    },
    deepCompareKeysSymmetricDifference: {
      fn: deepCompareKeysSymmetricDifference,
      description:
        "Compares two objects and returns the symmetric difference of their keys (keys that are in one object but not the other).",
    },
    deepCompareKeysIsSupersetOf: {
      fn: deepCompareKeysIsSupersetOf,
      description:
        "Compares two objects and checks if the keys of the first object (obj1) are a superset of the keys of the second object (obj2).",
    },
    deepCompareKeysIsSubsetOf: {
      fn: deepCompareKeysIsSubsetOf,
      description:
        "Compares two objects and checks if the keys of the first object (`obj1`) are a subset of the keys of the second object (`obj2`).",
    },
    deepCompareKeysDifference: {
      fn: deepCompareKeysDifference,
      description:
        "Compares two objects and returns the keys that are present in one object but not in the other.",
    },
    deepCompare: {
      fn: deepCompare,
      description:
        "Recursively compares two values (objects or arrays) for deep equality.",
    },
  },
  Dates: {
    isLeapYear: {
      fn: isLeapYear,
      description: "Checks if a year is a leap year.",
    },
    differenceBetweenDates: {
      fn: differenceBetweenDates,
      description: "Checks difference between dates.",
    },
    weekNumber: {
      fn: weekNumber,
      description: "Checks week number of the year in a date.",
    },
    addToDate: {
      fn: addToDate,
      description: "Adds to a date.",
    },
    isSameDay: {
      fn: isSameDay,
      description:
        "Checks if two Date objects represent the same calendar day.",
    },
    daysInMonth: {
      fn: daysInMonth,
      description:
        "Returns the number of days in a given month of a specific year.",
    },
    subtractDays: {
      fn: subtractDays,
      description: "Subtracts a specified number of days from a given date.",
    },
    convertToRelativeTime: {
      fn: convertToRelativeTime,
      description:
        " Converts a date to a relative time string (x minutes ago, y days ago).",
    },
    firstDayOfMonth: {
      fn: firstDayOfMonth,
      description: "Returns the date representing the first day of the month.",
    },
    lastDayOfMonth: {
      fn: lastDayOfMonth,
      description: "Returns the date representing the last day of the month.",
    },
    isWeekend: {
      fn: isWeekend,
      description:
        "Checks if the given date falls on a weekend (Saturday or Sunday).",
    },
    isValidDateString: {
      fn: isValidDateString,
      description: "Checks if a given string can be parsed into a valid Date.",
    },
    isValidISODateString: {
      fn: isValidISODateString,
      description: "Checks if a string is a valid ISO 8601 date.",
    },
    formatDate: {
      fn: formatDate,
      description: "Formats a date object into a string using a given format.",
    },
  },
  GeneralUtilities: {
    isIBAN: {
      fn: isIBAN,
      description: "Validates if a string is a valid IBAN.",
    },
    isPhoneNumberPT: {
      fn: isPhoneNumberPT,
      description: "Validates if a string is a Portuguese phone number.",
    },
    isTIN: {
      fn: isTIN,
      description:
        "Validates if a string is a valid Tax Identification Number (TIN).",
    },
    isCAE: {
      fn: isCAE,
      description:
        "Checks whether a given value is a valid CAE code format (Portuguese Economic Activity Code).",
    },
    isValidEmail: {
      fn: isValidEmail,
      description:
        "Validates whether the input string is a valid email address.",
    },
    retry: {
      fn: retry,
      description:
        "Attempts to execute an asynchronous function and retries it if it fails, up to a specified number of times.",
    },
    sleep: {
      fn: sleep,
      description:
        "Pauses execution for a given period of time and returns `true` after completion.",
    },
  },
  Urls: {
    isSecureUrl: {
      fn: isSecureUrl,
      description: "Checks if a URL uses HTTPS protocol.",
    },
    parseURLToObject: {
      fn: parseURLToObject,
      description:
        "Parses query parameters from a URL (string or URL object) into a plain object.",
    },
    serializeObjectToQuery: {
      fn: serializeObjectToQuery,
      description: "Serializes a flat object into a URL query string.",
    },
    removeQueryParam: {
      fn: removeQueryParam,
      description: "Removes a query parameter from a given URL string.",
    },
    addQueryParam: {
      fn: addQueryParam,
      description: "Adds or updates a query parameter in the given URL.",
    },
    convertToUrlFriendly: {
      fn: convertToUrlFriendly,
      description: "Converts a string into a URL-friendly format .",
    },
    parentPathname: {
      fn: parentPathname,
      description:
        "Retrieves the parent pathname of a given URL by removing the last segment of the pathname.",
    },
    pathSegments: {
      fn: pathSegments,
      description:
        "Extracts and returns the non-empty path segments of a given valid URL.",
    },
  },
};
