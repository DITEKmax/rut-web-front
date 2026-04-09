function salary(tax, ...payment) {
  if (!tax || arguments.length < 2) {
    console.log('ERROR');
    return;
  }

  let percent = parseInt(tax);
  let result = [];

  for (let i = 1; i < arguments.length; i++) {
    let payment = arguments[i];
    let salaryAfterTax = payment - payment * percent / 100;
    result.push(salaryAfterTax);
  }

  console.log(result.join(','));
}

salary('13%', 100);
salary('10%', 100, 200);
salary('10%', 100, 200, 300);
salary(undefined, 100);
salary('13%');