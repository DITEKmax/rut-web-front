function min(...args) {
  const nums = args.flat().filter(x => typeof x === 'number' && !isNaN(x));
  return Math.min(...nums);
}

console.log(min(100, 1));
console.log(min(1, 100));
console.log(min(4, 3, 2, 1));
console.log(min(100, [1, 2, 3]));
console.log(min([1, 2, 3], 100));
console.log(min(1));
console.log(min(undefined, 1));
console.log(min(NaN, null, undefined, 1));