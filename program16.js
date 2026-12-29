// Import the readline module
const readline = require("readline");

//Creat an interface for keyboard input
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

//creat an  empty arr/ay to store student names
let student = [ ];

//ask for the first student's name
    //store the first student's name 
    //ask for the remaining 9 students
    function asknextstudent(count) {
        if (count <= 10){

            rl.question(`enter the name of the student ${count}:`,(name) => {
                student.push(name);
                asknextstudent(count+1);
                });
            }else{
                weclome(0);
            rl.close();
            }
    };

                console.log(`welcome,${student[i]}!`);
                console.log(`we happy you are here.`);
    asknextstudent(2);