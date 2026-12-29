// Import the readline module
const readline = require("readline");

// Create an interface for keyboard input and screen output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Create an empty array to store student names
let students = [];

// Ask for the first student's name
rl.question("Enter the name of student 1: ", (name) => {

  // Store the first student's name
  students.push(name);

  // Ask for the remaining 9 students
  function askNextStudent(count) {

    if (count <= 10) {

      rl.question(`Enter the name of student ${count}: `, (name) => {

        students.push(name);

        askNextStudent(count + 1);   });

    } else {

      // Welcome all 10 students using a for loop
      for (let i = 0; i < students.length; i++) {

        console.log(`Welcome, ${students[i]}!`);
        console.log("We are happy you are here.");   }

      rl.close();   } }

  askNextStudent(2); });