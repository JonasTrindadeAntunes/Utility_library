npm init -y
npm install @faker-js/faker
npm install --save-dev typescript ts-node @types/node
npx tsc --init

npx ts-node generateFakePeople.ts
npx ts-node generateFakePeopleWithRepetitions.ts

//JOIN A NPM LIB FOR REGEX BECAUSE OF LIMITATION IN FAKER//////////////

Motivation
Regular expressions are used in every language, every programmer is familiar with them. Regex can be used to easily express complex strings. What better way to generate a random data than with a tool you can easily describe what string you want?

Thanks to String-Random for giving me the idea to make this in the first place and randexp for the nifty little `.gen` syntax.

Install
For node.js install with npm

npm install randexp
