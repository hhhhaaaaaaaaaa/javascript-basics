//Import node.js built-in readline module to collect user input from the terminal
const readline = require("readline");
//creates a question-and-answer connection between the customers and the computer.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
//convert 1 to yes, 0 to no.
function option (input) {
    //convert the input to number
    const number = Number(input);  
    // input 1 is accepting a service  
    if(number === 1) {
        //show the result"yes"
        return ("yes");
        } else {
            //input 0 is refusing a service
            if(number === 0) {
                //shoe the result"no"
                return ("no");
                } else {
                    //inputing any number other than 1 and 0 is invalid
                   return ("invalid");   
                }   
            }    
        }
//ask how many Small Cars the customer rents                
rl.question ("How many Small Cars?", (answer1) => {
    // ask how many Sedans the customer rents
    rl.question ("How many Sedans?", (answer2) => {
        //ask how many SUVs the customer rent
        rl.question ("How many SUVs?", (answer3) => {
            //ask how many Luxury Cars the customer rents
            rl.question ("How many Luxury Cars?", (answer4) => {
                //ask how many Vans the customer rents
                rl.question ("How many Vans?", (answer5) => {
                    //ask how many days do customer want to rent
                    rl.question ("How many days do you want to rent?", (answer6) => {
                        //ask whether the customer wants GPS Navigation
                        rl.question ("Do you want GPS Navigation?", (input1) => {
                            //ask whether the customer wants a Child Seat
                            rl.question ("Do you want Child Seat?", (input2) => {
                                //ask whether the customer wants Insurance
                                rl.question ("Do you want Insurance?", (input3) => {
                                    //show the price for each vehicle Insurance
                                    const mainprice = [45,60,85,100,120];
                                    //show the price for additional services
                                    const additionalprice = [10,8,15];
                                    //convert the answer to number[]
                                    const number1 = Number (answer1);
                                    const number2 = Number (answer2);
                                    const number3 = Number (answer3);
                                    const number4 = Number (answer4);
                                    const number5 = Number (answer5);
                                    const number6 = Number (answer6);
                                   //convert the input to number (1 = yes, 0 = no)
                                    const number7 = Number (input1);                                    
                                    const number8 = Number (input2);
                                    const number9 = Number (input3);
                                    rl.close();        
                                                                                                                                                                                
                                    });    
                                });                                  
                            });
                        });
                    });        
                });
            });
        });
    });
   
                                            