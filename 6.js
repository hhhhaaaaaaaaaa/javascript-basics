function largestOfThree(a,b,c){
    let largest=a
    if (b>largest){
        largest = b;
    }
    if (c>largest){
        largest=c
    }
    return largest;
}
console.log(largestOfThree(7, 12, 5)); // 12
