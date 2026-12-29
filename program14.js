function sumTo(n){
    if(n===1){
        return 1;   //base case
    }
    return n+sumTo(n-1)
}

console.log(sumTo(2))