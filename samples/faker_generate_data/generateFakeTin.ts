import { faker } from "@faker-js/faker";
import * as fs from "fs";
const RandExp = require("randexp");

interface CountryTIN {
  name: string;
  length: number | number[];
  regex?: RegExp;
}

const countriesTin: Map<string, CountryTIN> = new Map([
  ["AT", { name: "Austria", length: [7, 9] }],
  ["BE", { name: "Belgium", length: 11 }],
  ["BG", { name: "Bulgaria", length: 10 }],
  ["CZ", { name: "Czech Republic", length: [9, 10] }],
  ["DE", { name: "Germany", length: 11 }],
  ["DK", { name: "Denmark", length: 10 }],
  ["EE", { name: "Estonia", length: 11 }],
  ["EL", { name: "Greece", length: 9 }],
  ["HR", { name: "Croatia", length: 11 }],
  ["HU", { name: "Hungary", length: 10 }],
  ["LT", { name: "Lithuania", length: 11 }],
  ["LU", { name: "Luxembourg", length: 13 }],
  ["NL", { name: "Netherlands", length: 9 }],
  ["PL", { name: "Poland", length: [10, 11] }],
  ["PT", { name: "Portugal", length: 9 }],
  ["RO", { name: "Romania", length: 13 }],
  ["SE", { name: "Sweden", length: 10 }],
  ["SI", { name: "Slovenia", length: 8 }],
  ["SK", { name: "Slovakia", length: [9, 10] }],

  /* 8 digits: \d{8} + 1 letter: [A-Z]*/
  ["CY", { name: "Cyprus", length: 9, regex: /\d{8}[A-Z]/ }],

  /*
	  - 8 digits + 1 letter \d{8}[A-Z]
    OR
	  - L + 7 digits + 1 letter
	  - K + 7 digits + 1 letter
	  - X/Y/Z + 7 digits + 1 letter
	  - M + 7 digits + 1 letter
	   [KLMXYZ]\d{7}[A-Z]
	*/
  ["ES", { name: "Spain", length: 9, regex: /[KLMXYZ]\d{7}[A-Z]|\d{8}[A-Z]/ }],

  /*
        11 characters:  
            - 6 digits = \d{6}
            - 1 character which can be + (plus), - (minus) or the letter A = [+-A]
            - 3 digits = \d{3}
            - 1 alphanumeric character(upper case) = [A-Z0-9]
    */
  ["FI", { name: "Finland", length: 11, regex: /\d{6}[+-A]\d{3}[A-Z0-9]/ }],

  /*
        13 digits:
            - First digit is 0, 1, 2 or 3 = [0-3]
            - 12 digits = \d{12}
    */
  ["FR", { name: "France", length: 13, regex: /[0-3]\d{12}/ }],

  /*
        8 characters:
            - 7 digits = \d{7}  
            - 1 or 2 letters ,if 2 letters second letter is W = [A-Z]W?
    */
  ["IE", { name: "Ireland", length: [8, 9], regex: /\d{7}[A-Z]W?/ }],

  /*
        16 characters:
            - 6 letters + 2 digits + 1 letter + 2 digits + 1 letter + 3 digits + 1 letter 
    */
  [
    "IT",
    {
      name: "Italy",
      length: 16,
      regex: /[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]/,
    },
  ],

  /*
		- Date of birth format DDMMYY :
			- DD = (0[1-9]|[12][0-9]|3[01])
			- MM = (0[1-9]|1[0-2])
			- YY = \d{2}
		- 5 digits = \d{5}

	*/
  [
    "LV",
    {
      name: "Latvia",
      length: 11,
      regex: /(0[1-9]|[12][0-9]|3[01])(0[1-9]|1[0-2])\d{2}\d{5}/,
    },
  ],

  /* 8 characters:
	   -7 digits = \d{7}
	   -1 letter (M, G, A, P, L, H, B, Z) = [MGAPLHBZ]
	OR 
	  9 digits regex: \d{9}
	 */
  ["MT", { name: "Malta", length: [8, 9], regex: /(\d{7}[MGAPLHBZ]|\d{9})/ }],
]);

type Tin = {
  countryCode: string;
  tinNumber: string;
};

function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

const generateFakeTin = (count: number): Tin[] => {
  let tinNumbers: string = "";
  let countNum = 0;
  const tin: Tin[] = [];

  while (countNum < count) {
    const randomNumber = getRandomInt(0, countriesTin.size);
    const randomCountryCodeTin = [...countriesTin][randomNumber][0];

    const countryTin = countriesTin.get(randomCountryCodeTin);

    //if exists the country tin
    if (countryTin !== undefined) {
      const countryTinRegex = countryTin.regex;

      if (countryTinRegex !== undefined) {
        //if exists the regex
        const helper = new RandExp(countryTinRegex).gen();

        const tinNumber: Tin = {
          countryCode: randomCountryCodeTin,
          tinNumber: helper,
        };

        tin.push(tinNumber);
      }

      if (countryTinRegex === undefined) {
        //if not exists the regex
        const randomLengthTin = getRandomInt(0, 1);
        const randomTinLength = Array.isArray(countryTin.length)
          ? countryTin.length[randomLengthTin]
          : countryTin.length;

        const countryTinNumber = faker.helpers.fromRegExp(
          `[0-9]{${randomTinLength}}`
        );

        const tinNumber: Tin = {
          countryCode: randomCountryCodeTin,
          tinNumber: countryTinNumber,
        };

        tin.push(tinNumber);
      }
    }

    const tinNumber: Tin = {
      countryCode: faker.helpers.fromRegExp(`[A-Z]{2}`),
      tinNumber: faker.helpers.fromRegExp(`[0-9]{${getRandomInt(0, 15)}}`),
    };

    tin.push(tinNumber);

    countNum++;
  }

  return tin;
};

const tins = generateFakeTin(10000);
fs.writeFileSync("fake_Tin_20000_array.txt", JSON.stringify(tins, null, 2));

console.log("✅ Saved 20000 fake tin to fake_Tin_20000_array.txt");
