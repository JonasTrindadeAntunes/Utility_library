import { faker } from "@faker-js/faker";
import * as fs from "fs";

const euCountryIbanLengths = new Map<string, number>([
  ["AT", 20], // Austria
  ["BE", 16], // Belgium
  ["BG", 22], // Bulgaria
  ["CY", 28], // Cyprus
  ["CZ", 24], // Czech Republic
  ["DE", 22], // Germany
  ["DK", 18], // Denmark
  ["EE", 20], // Estonia
  ["ES", 24], // Spain
  ["FI", 18], // Finland
  ["FR", 27], // France
  ["GR", 27], // Greece
  ["HR", 21], // Croatia
  ["HU", 28], // Hungary
  ["IE", 22], // Ireland
  ["IT", 27], // Italy
  ["LT", 20], // Lithuania
  ["LU", 20], // Luxembourg
  ["LV", 21], // Latvia
  ["MT", 31], // Malta
  ["NL", 20], // Netherlands
  ["PL", 28], // Poland
  ["PT", 25], // Portugal
  ["RO", 24], // Romania
  ["SE", 24], // Sweden
  ["SI", 19], // Slovenia
  ["SK", 24], // Slovakia
]);

function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);

  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

const generateFakeIban = (count: number): string => {
  let ibans: string = "";
  let countNum = 0;

  while (countNum < count) {
    const randomNumber = getRandomInt(0, euCountryIbanLengths.size);
    const countryCode = [...euCountryIbanLengths.keys()][randomNumber];
    const iban = faker.finance.iban({ countryCode: countryCode });
    const randomIban = faker.finance.iban();

    ibans = ibans.concat(iban.concat("\n")).concat(randomIban.concat("\n"));

    countNum++;
  }

  return ibans;
};

const ibans = generateFakeIban(100000);
fs.writeFileSync("fake_ibans_200000_array.txt", ibans);

console.log("✅ Saved 200000 fake ibans to fake_ibans_200000_array.txt");
