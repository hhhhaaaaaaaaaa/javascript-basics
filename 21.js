const readline = 
require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let count = 0;
const target = 3;
function guessnumber(){
    if (count < 3){
        rl.question("guess your number", (input) => {
            const number = Number (input);

            if (number === target) {
                console.log("you are win");
            rl.close();
        } else {
            console.log("try again");
            count++;
            guessnumber();
            }
        });
    } else {
        console.log("give over");
        rl.close();
    }
}

guessnumber();