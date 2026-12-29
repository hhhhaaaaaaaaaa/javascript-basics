const readline = 
require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let count = 0
function Askname(){
    if (count<10){
        rl.question ("What is your name? " ,(name) => {
            console.log(`Welcome, ${name}!`);
            count++;
            Askname();
            });
        } else {
             rl.close();
        }
}

console.log(Askname(5));