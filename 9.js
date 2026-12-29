const readline = require("readline");

const rl = readline.createInterface ({
  input: process.stdin,
  output: process.stdout
                                                           
});
  rl.question("Price of first item: ", function(first) {
    rl.question("Price of second item: ", function(second) {
      rl.question("Price of third item: ", function(third) {
        const price1 = Number(first);
        const price2 = Number(second);
        const price3 = Number(third);
        const total = price1 + price2 + price3; 
        console.log(`Total cost: $${total}`);
        rl.close();                                                                 
     });
    })  ;                                                                 
    })  ;