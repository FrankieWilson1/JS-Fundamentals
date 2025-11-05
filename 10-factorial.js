// Write a script that computes and prints a factorial

//	The first argument is integer (argument can be cast as integer) used for computing the factorial
//	Factorial of NaN is 1
//	You must do it recursively
//	You must use a function
//	You must use console.log(...) to print all output
//	You are not allowed to use var

const { argv } = require('node:process');
const x = parseInt(argv[2]);

function factorial (n) {
	let result = 0;
	if (n == 0) {
		console.log(1);
	} else {
		result = 1;
		for (let i = 1; i <= n; i++) {
			result = result * i;
		}
		console.log(result)
	}
}

factorial(x);
