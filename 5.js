const tries = ["1111","1234"];//input
let attempts = 0;
let granted = false;
while (attempts <3 && !granted) {
    const pin = tries[attempts];
    attempts++;
    if(pin === "1234"){
        granted=true;
    }
}
if (granted)console.log("Access granted");
else console.log("Card locked");