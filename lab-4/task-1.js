function sumDigits(number) {
  let str = String(Math.floor(Math.abs(number)));
  
  let sum = 0;
  while (str.length > 0) {
    let digit = str[0];  
    sum += Number(digit); 
    str = str.slice(1);  
  }
  
  console.log(sum);
}

sumDigits(245678);  
sumDigits(97.651);  
sumDigits(79,102);  
sumDigits(-543);   
