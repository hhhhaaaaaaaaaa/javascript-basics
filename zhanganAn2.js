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
                                   //show the customer's selections
                                    console.log("GPS:",option (input1));
                                    console.log("Child Seat:",option (input2));
                                    console.log("Insurance:",option (input3));
                                    //entering the negative number is invalid， cheak the number
                                    if (number1<0||number2<0||number3<0||number4<0||number5<0||number6<0){
                                        //reminder message error
                                        console.log("Error:Input cannot be negative");
                                    } else {
                                        //caculate the price cost by  Vehicle rental prices
                                        const total = number1*mainprice[0]+number2*mainprice[1]+number3*mainprice[2]+number4*mainprice[3]+number5*mainprice[4];
                                        //caculate the price cost by Vehicle rental prices and rental days
                                        const total1 = total*(number6);
                                        //initialize discount to 0 and declare the discounted rental total variable
                                        let discount = 0;
                                        let Vehiclerentaltotal; 
                                        // the condition is when the price is greater than 300 yuan the discount is $30                                                                           
                                        if (total1 >= 300) {
                                            //meet the condition for the discount
                                            discount = 30;   
                                            //caculate the discounted price                                       
                                            Vehiclerentaltotal=total1 - 30;
                                            //show the discount information
                                            console.log("Discount:$30");
                                            //display the discounted price
                                            console.log("Vehicle rental total:",Vehiclerentaltotal);                                                                                            
                                            } else {
                                                //don't meet the condition for the discount
                                                discount = 0;
                                                //show the information
                                                console.log("Don't have discount");
                                                //caculate the discounted price
                                                Vehiclerentaltotal = total1;
                                                //display the original price
                                                console.log("Vehicle rental total:",Vehiclerentaltotal);                                        
                                            };                                                                                                                                                                            
                                            //calculate the total cost of additional services                                   
                                            const total2 = number7*additionalprice[0] + number8*additionalprice[1] + number9*additionalprice[2];
                                            // Display additional service cost
                                            console.log("Additional services:",total2);
                                            //caculate the total price 
                                            const total3= Vehiclerentaltotal+total2;
                                            //show the total price
                                            console.log("total3:",total3);       
                                            //Initialize change variable to 0
                                            let change = 0 ;
                                            //Define a function to repeatedly ask for payment until enough money is provided               
                                            function askpayment () {
                                                //ask the customer how much they will pay
                                                rl.question ("How much will pay?", (money) => {
                                                    //convert the money to number
                                                    const number = Number (money);
                                                    //if payment exceeding the total price
                                                    if (number === total3 ){
                                                        //caculate the change
                                                        change = number - total3
                                                        //show the information about payment auccessful
                                                        console.log ("Payment auccessful");
                                                        //show the change
                                                        console.log("chang:",change);
                                                        //the readline interface to end the program
                                                        rl.close();
                                                    } else {
                                                        //if payment less than the total price
                                                        if (number < total3) {
                                                            //display the message of payment failed
                                                            console.log ("Payment failed, please try again.");
                                                            //ask customer to pay it again
                                                            askpayment();
                                                        } else {
                                                            //if payment more than the total price
                                                            if (number > total3) {
                                                                //caculate the change
                                                                change = number - total3 
                                                                //display the message of pay auccessful                                                           
                                                                console.log ("Payment auccessful");
                                                                //display the message of change
                                                                console.log ("change:",change);
                                                            }
                                                        }
                                                        //display the cheaklist                                                                                                       
                                                        console.log("Car Rental Checklist:");
                                                        //show the number of small cars
                                                        console.log("Small Cars:",number1);
                                                        //show the number of Sedans
                                                        console.log("Sedans",number2);
                                                        //show the number of SUVs
                                                        console.log("SUVs", number3);
                                                        //show the number of Luxury Cars
                                                        console.log("Luxury Cars", number4);
                                                        //show the number of small cars
                                                        console.log("Vans:",number5);
                                                        //show the number of GPS
                                                        console.log("GPS:",option (input1));
                                                        //show the number of Child Seat                                                   
                                                        console.log("Child Seat:",option (input2));
                                                        //show the number of Insurance
                                                        console.log("Insurance:",option (input3));
                                                        //show the discount
                                                        console.log("discount:",discount);
                                                        //show the total price
                                                        console.log("total price:",total3);
                                                        //show the amount payable
                                                        console.log("amount payable:",total3);
                                                        //show the payment
                                                        console.log("payment:",number);
                                                        //show the change
                                                        console.log("change:",change);
                                                        //close the readline interface when the program ends
                                                        rl.close();                                                    
                                                        }
                                                    });
                                                }
                                                //Start the first payment
                                            askpayment();                                                     
                                        }                                                                                                                                         
                                    });    
                                });                                  
                            });
                        });
                    });        
                });
            });
        });
    });