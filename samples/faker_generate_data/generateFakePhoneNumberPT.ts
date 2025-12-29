import { faker } from "@faker-js/faker";
import * as fs from "fs";

const regionPrefixesPT: Set<string> = new Set<string>([
  "21",
  "22",
  "30", // services
  "231",
  "232",
  "233",
  "234",
  "235",
  "236",
  "238",
  "239",
  "241",
  "242",
  "243",
  "244",
  "245",
  "249",
  "251",
  "252",
  "253",
  "254",
  "255",
  "256",
  "258",
  "259",
  "261",
  "262",
  "263",
  "265",
  "266",
  "268",
  "269",
  "271",
  "272",
  "273",
  "274",
  "275",
  "276",
  "277",
  "278",
  "279",
  "281",
  "282",
  "283",
  "284",
  "285",
  "286",
  "289",
  "291",
  "292",
  "295",
  "296",
]);

const mobilePrefixesPT: Set<string> = new Set<string>(["91", "92", "93", "96"]);

function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

const generateFakePhoneNumber = (count: number): string => {
  let phoneNumbers: string = "";
  let countNum = 0;

  while (countNum < count) {
    const randomNumberRegionPrefix = getRandomInt(0, regionPrefixesPT.size);
    const randomRegionPrefixPT = [...regionPrefixesPT][
      randomNumberRegionPrefix
    ];

    const randomNumberMobilePrefix = getRandomInt(0, 4);
    const randomMobilePrefixPT = [...mobilePrefixesPT][
      randomNumberMobilePrefix
    ];

    let regex351Phone: RegExp = new RegExp("");
    let regex00351Phone: RegExp = new RegExp("");

    if (randomRegionPrefixPT.length === 2) {
      regex351Phone = new RegExp(`[+]351${randomRegionPrefixPT}[0-9]{7}`);
      regex00351Phone = new RegExp(`00351${randomRegionPrefixPT}[0-9]{7}`);
    }

    if (randomRegionPrefixPT.length === 3) {
      regex351Phone = new RegExp(`[+]351${randomRegionPrefixPT}[0-9]{6}`);
      regex00351Phone = new RegExp(`00351${randomRegionPrefixPT}[0-9]{6}`);
    }

    const regex351Mobile = new RegExp(`[+]351${randomMobilePrefixPT}[0-9]{7}`);
    const regex00351Mobile = new RegExp(`00351${randomMobilePrefixPT}[0-9]{7}`);

    const phoneNumber_351Phone = faker.helpers.fromRegExp(regex351Phone);
    const phoneNumber_00351Phone = faker.helpers.fromRegExp(regex00351Phone);
    const phoneNumber_351Mobile = faker.helpers.fromRegExp(regex351Mobile);
    const phoneNumber_00351Mobile = faker.helpers.fromRegExp(regex00351Mobile);

    const randomNumbersPhoneNumbers = faker.phone.number({
      style: "international",
    });
    phoneNumbers = phoneNumbers
      .concat(phoneNumber_351Phone.concat("\n"))
      .concat(phoneNumber_00351Phone.concat("\n"))
      .concat(phoneNumber_351Mobile.concat("\n"))
      .concat(phoneNumber_00351Mobile.concat("\n"))
      .concat(randomNumbersPhoneNumbers.concat("\n"));

    countNum++;
  }

  return phoneNumbers;
};

const phones = generateFakePhoneNumber(100000);
fs.writeFileSync("fake_phoneNumbersPT_500000_string.txt", phones);

console.log(
  "✅ Saved 500000 fake phone number to fake_phoneNumbersPT_500000_string.txt"
);
