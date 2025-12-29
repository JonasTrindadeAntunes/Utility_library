import { faker } from "@faker-js/faker";
import * as fs from "fs";

type Person = {
  name: string;
  address: string;
  email: string;
  phone_number: string;
  job: string;
  company: string;
  dob: string;
  ssn: string;
  username: string;
  password: string;
  credit_card: {
    number: string;
    expiry: string;
    provider: string;
    security_code: string;
  };
};

const generateFakePeople = (count: number): Person[] => {
  const people: Person[] = [];
  const seen = new Set<string>();

  while (people.length < count) {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const uniqueKey = `${name}|${email}`;

    if (seen.has(uniqueKey)) continue;
    seen.add(uniqueKey);

    const person: Person = {
      name,
      address:
        faker.location.streetAddress() +
        ", " +
        faker.location.city() +
        ", " +
        faker.location.state(),
      email,
      phone_number: faker.phone.number(),
      job: faker.person.jobTitle(),
      company: faker.company.name(),
      dob: faker.date.birthdate().toISOString().split("T")[0],
      ssn: faker.helpers.replaceSymbols("###-##-####"),
      username: faker.internet.username(),
      password: faker.internet.password({ length: 12, memorable: false }),
      credit_card: {
        number: faker.finance.creditCardNumber(),
        expiry: faker.date.future().toISOString().split("T")[0].slice(0, 7),
        provider: faker.finance.creditCardIssuer(),
        security_code: faker.string.numeric(3),
      },
    };

    people.push(person);
  }

  return people;
};

const people = generateFakePeople(1000);
fs.writeFileSync("fake_people_1000_array.txt", JSON.stringify(people, null, 2));

console.log("✅ Saved 1000 fake people to fake_people_1000_array.txt");
