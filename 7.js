function countdown(n) {
  if (n === 0) {
    console.log("hello");
    return;          // base case
  }
 
  console.log(n);
  countdown(n - 1); // smaller step
}
 
countdown(100);