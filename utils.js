// Line 1
function add(a, b) { return a + b; }

// Line 2
function sub(a, b) { return a - b; }

// Line 3
function mul(a, b) { return a * b; }

// Line 4
function div(a, b) { return a / b; }

// Line 5
console.log("Utility functions loaded");

// Line 6
let x = 10;

// Line 7
let y = 5;

// Line 8
console.log(add(x, y));

// Line 9
console.log(sub(x, y));

// Line 10
console.log(mul(x, y));

// Line 11
console.log(div(x, y));

// Line 12
function square(n) { return n * n; }

// Line 13
function cube(n) { return n * n * n; }

// Line 14
console.log(square(4));

// Line 15
console.log(cube(3));

// Line 16
let arr = [1,2,3,4,5];

// Line 17
arr.forEach(num => console.log(num));

// Line 18
function greet(name) { return "Hello " + name; }

// Line 19
console.log(greet("Vicky"));

// Line 20
function isEven(n) { return n % 2 === 0; }

// Line 21
console.log(isEven(4));

// Line 22
console.log(isEven(7));

// Line 23
let obj = {name: "Test", age: 20};

// Line 24
console.log(obj);

// Line 25
function max(a,b){ return a>b?a:b; }

// Line 26
console.log(max(10,20));

// Line 27
function min(a,b){ return a<b?a:b; }

// Line 28
console.log(min(10,20));

// Line 29
let str = "Git Practice";

// Line 30
console.log(str);

// Line 31
function reverse(s){ return s.split("").reverse().join(""); }

// Line 32
console.log(reverse("hello"));

// Line 33
let num = 42;

// Line 34
console.log(num);

// Line 35
function random(){ return Math.random(); }

// Line 36
console.log(random());

// Line 37
function power(a,b){ return Math.pow(a,b); }

// Line 38
console.log(power(2,3));

// Line 39
let flag = true;

// Line 40
console.log(flag);

// Line 41
console.log("Before bug");

// Line 42  <-- BUG LINE
console.log("Crash bug here");

// Line 43
console.log("After bug");

// Line 44
function test(){ return "test"; }

// Line 45
console.log(test());

// Line 46
let data = [10,20,30];

// Line 47
data.map(d => console.log(d));

// Line 48
function sumArr(arr){ return arr.reduce((a,b)=>a+b,0); }

// Line 49
console.log(sumArr(data));

// Line 50
console.log("End of file");
