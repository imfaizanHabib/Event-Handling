// Chapter 1 - Q1
const names1 = ["Ahmad", "Sami", "Shakeel", "Zubair", "Zia"];
const names2 = ["Faiza", "Hira", "Maryam", "Ayesha", "Hafsa"];

// Concat Method / Concatenation
// const results1 = names1.concat(names2);
// console.log(results1)


// Spread Operator
const results1 = [...names1, ...names2];
console.log(results1)