let change = 0;

function askpayment() {
  rl.question("How much will pay?", (money) => {
    const number = Number(money);

    if (number === total3) {
      change = number - total3;
      console.log("Payment successful");
      console.log("chang:", change);
      rl.close();
    } else {
      if (number < total3) {
        console.log("Payment failed, please try again.");
        askpayment();
      } else {
        if (number > total3) {
          change = number - total3;
          console.log("Payment successful");
          console.log("change:", change);
          rl.close();
        }
      }
    }
  });
}