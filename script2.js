// console.log([1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0));

// console.log([1, 2, 3, 4].map(n => n * 2));

// console.log([5, 10, 15].reduce((a, b) => a + b, 0));

// console.log([...new Set([1, 2, 2, 3, 4, 4, 5])]);

// console.log(Math.max(...[10, 20, 5, 40, 15]));

// console.log([5, 2, 8, 1, 4].sort((a, b) => a - b));

// console.log([1, 2, 3, 4].join(","));

// console.log(["apple", "kiwi", "banana", "pear"].filter(w => w.length > 4));

// console.log([...[1, 2, 3], ...[4, 5, 6]]);

// console.log([18, 22, 30, 25, 28].reduce((a, b) => a + b, 0) / 5);

// console.log([10, -5, 20, -15, 30].filter(n => n < 0));

// console.log([1, 2, 3, 4, 5].slice(0, 2), [1, 2, 3, 4, 5].slice(2));

// console.log(["banana", "apple", "grape"].sort());

// console.log([3, 5, 7].map(n => n + 1));

// console.log([5, 10, 15, 20].includes(10));

// const arr107 = [1, 2, 3];
// console.log(arr107.flatMap((v, i) => arr107.slice(i + 1).map(w => v + w)));

// console.log([5, -10, 15].some(n => n < 0));

// console.log(["apple", "banana", "cherry"].join(" - "));

// console.log([2, 3, 4].reduce((a, b) => a * b, 1));

// console.log([[1, 2], [3, 4], [5]].flat());

// console.log([{ name: "Ali", age: 25 }, { name: "Vali", age: 17 }, { name: "Sami", age: 20 }, { name: "John", age: 30 }].filter(u => u.age > 18 && u.name.toLowerCase().includes("a")));

// console.log(["apple", "banana", "cherry", "watermelon"].reduce((a, b) => a.length >= b.length ? a : b));

// const arr114 = [1, 2, 3, 4, 5];
// console.log([...arr114.slice(-2), ...arr114.slice(0, -2)]);

// const arr115 = [1, 2, 2, 3, 4, 4, 5];
// console.log(arr115.filter(n => arr115.indexOf(n) === arr115.lastIndexOf(n)));

// console.log([0, 1, false, 2, "", 3, null, NaN].filter(Boolean));

// const arr117 = [1, 2, 3];
// console.log(arr117.flatMap((v, i) => arr117.slice(i + 1).map(w => [v, w])));

// const arr118 = [10, 2, 5, 8, 3];
// console.log(`Min: ${Math.min(...arr118)}, Max: ${Math.max(...arr118)}`);

// console.log([-3, -2, -1, 0, 1, 2, 3].find(n => n > 0));

// console.log([1, 2, 3, 4, 5].indexOf(5));

// console.log([1, 3, 5, 7].some(n => n % 2 === 0));

// console.log([1, 2, 3, 4].every(n => n > 0));

// console.log([1, 2, 3, 4].join("-"));

// console.log(Array.isArray([1, 2, 3]));

// console.log(new Array(5).fill(9));

// console.log([1, 2, 3, 4, 3].lastIndexOf(3));

// console.log([-1, 2, -3, 4].filter(n => n > 0).map(n => n ** 2));

// console.log([100, -50, 200, 300, -100].filter(n => n > 0).reduce((a, b) => a + b, 0));

// console.log([1, 2, 3, 4].reduce((a, b) => a + (b ** 2), 0));

// console.log(["apple", "banana", "cherry"].reduce((acc, val, i) => ({ ...acc, [val]: i + 1 }), {}));

// console.log({ totalPrice: [{ price: 30 }, { price: 20 }, { price: 50 }].reduce((a, b) => a + b.price, 0) });

// console.log([{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }, { id: 3, name: "Charlie" }].find(u => u.id === 3));

// const arr133 = [-5, 3, 7, 2, -1, 6];
// const pos133 = arr133.filter(n => n > 0);
// console.log({
//     positiveCount: pos133.length,
//     negativeCount: arr133.length - pos133.length,
//     positiveSum: pos133.reduce((a, b) => a + b, 0),
//     smallestPositive: Math.min(...pos133)
// });

// console.log([3, 5, 3, 8, 5, 3, 8, 3].reduce((acc, n) => {
//     acc[n] = (acc[n] || 0) + n;
//     return acc;
// }, {}));

// const arr135 = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
// const counts135 = arr135.reduce((acc, n) => {
//     acc[n] = (acc[n] || 0) + 1;
//     return acc;
// }, {});
// const maxCount135 = Math.max(...Object.values(counts135));
// console.log(Math.min(...Object.keys(counts135).filter(k => counts135[k] === maxCount135).map(Number)));

// console.log([{ name: "Alice", age: 17 }, { name: "Bob", age: 19 }, { name: "Charlie", age: 20 }]
//     .map(u => ({ ...u, age: u.age + 1 }))
//     .filter(u => u.age >= 18));

// console.log([[1, 2], [3, 4], [5, 6]].flat().reduce((a, b) => a + b, 0));

// const arr138a = [1, 2, 3, 4];
// const arr138b = [3, 4, 5, 6];
// console.log(arr138a.filter(n => arr138b.includes(n)));

// console.log(["hello world", "good morning", "have a nice day"]
//     .map(s => s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")));

// console.log([1, -2, 3, -4, 5].filter(n => n > 0).map(n => n ** 2).sort((a, b) => a - b));

// console.log([1, 2, 3, 4, 5, 5, 6, 7, 7].reduce((acc, n) => {
//     acc[n] = (acc[n] || 0) + 1;
//     return acc;
// }, {}));




