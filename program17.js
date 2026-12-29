const readline = require("readline")
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
let count = 1;
function welcomeStudent(){
    if (count<=10){
        rl.question("What is your name?",(name) => {
            console.log(`Welcome,${name}!`);
            console.log("We are happy you are here.\n");

            count++;
            welcomeStudent(); }); }
            else{
                console.log("All 10 students have been welcomed!");
                rl.close(); 
        
    }
}
welcomeStudent();