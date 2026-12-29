const readline = require("readline");// Import the built-in readline module for terminal input.
const rl = readline.createInterface({//1. Create an interface to read keyboard input and print messages on console.
  input: process.stdin,
  output: process.stdout
  });
  rl.question("How old are you? ", (answer) => {//1. Show the question and wait for user’s input.
    const age = Number(answer);//1. Convert the input string into a number.
    if (age >= 13) {//Check if the user’s age is 13 or older.
    console.log("You can enter the movie night.") //Print permission message when condition is true.
    } else {
    console.log("Sorry, you cannot enter yet.");//1. Print rejection message when younger than 13.
}
    rl.close();//Close the input interface and terminate the program.
});