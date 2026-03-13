function toBase(number, base){
    let numStr = Math.floor(number).toString(base);
    let len = numStr.length;
    let padLen = 1;

    while (padLen < len) {
    padLen *= base;
    }

    return numStr.padStart(padLen, '0');
}

console.log(toBase(240, 2));  
console.log(toBase(5, 2));    
console.log(toBase(240, 8));  
console.log(toBase(2025, 10)); 
console.log(toBase(1, 10));   
console.log(toBase(27, 16));     // "1B"