/**
 * Converts a Blob object to a File object with a specified file name.
 * This function creates a new `File` object from a `Blob` and assigns the specified file name,
 * MIME type (from the Blob), and last modification time.
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/API/Blob
 *
 * @export
 * @param {Blob} blob - The Blob object to be converted to a File.
 * @param {string} fileName - The name to assign to the resulting File.
 * @returns {File} - A new File object that represents the Blob with the specified name and properties.
 *
 * @example
 * const myBlob = new Blob(['This is a test for a file'], { type: 'text/plain' });
 * const myFile = blobToFile(myBlob, 'test.txt');
 * myFile.name // => 'test.txt'
 * myFile.type // => 'text/plain'
 * myFile.lastModified // => Timestamp of the last modification
 */
export function blobToFile(blob: Blob, fileName: string): File {
	return new File([blob], fileName, {
		type: blob.type,
		lastModified: Date.now(),
	});
}

/**
 * Converts a File object to a Blob object.
 *
 * Docs: https://developer.mozilla.org/en-US/docs/Web/API/File
 *
 * @export
 * @param {File} file - The file to convert.
 * @returns {Blob} - A Blob object representing the file.
 *
 * @example
 * const file = new File(['This is a test for a file'], 'test.txt', { type: 'text/plain' });
 * const blob = fileToBlob(file); // Converts the file to a Blob
 *
 * blob.type // => 'text/plain'
 * blob.size // => 25 (length of "This is a test for a file")
 * blob.text() // Returns a promise that resolves to the text content of the Blob ("This is a test for a file")
 *
 * const obj = { name: 'jonas', age: 30, hobbies: ['sports', 'gaming'] };
 * const blob = new File([JSON.stringify(obj)], 'person.json', {
 *	type: 'application/json',
 * });
 *
 * blob.size // => 55 (length of the JSON string)
 * blob.type // => 'application/json'
 * blob.name // => 'person.json'
 * blob.text() // => "{\"name\":\"jonas\",\"age\":30,\"hobbies\":[\"sports\",\"gaming\"]}"
 *
 *
 */
export function fileToBlob(file: File): Blob {
	return new Blob([file], { type: file.type });
}

/**
 * Downloads a file from the specified URL and converts it into a `File` object.
 *
 * @export
 * @async
 * @function urlToFile
 * @param {string} url - The URL of the remote file to fetch.
 * @param {string} filename - The name to assign to the resulting `File` object.
 * @param {?string} [mimeType] - Optional MIME type override. If not provided, the response's Content-Type will be used.
 * @returns {Promise<File>} A promise that resolves to a `File` object representing the downloaded content.
 * @throws Will throw an error if the fetch operation fails or the response is not OK .
 */
export async function urlToFile(url: string, filename: string, mimeType?: string): Promise<File> {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`Failed to fetch file from URL: ${response.status} ${response.statusText}`);

	const data = await response.blob();
	const metadata = { type: mimeType || data.type };

	return new File([data], filename, metadata);
}
