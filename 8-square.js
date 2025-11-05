//  Write a script that prints a square
//	The first argument is the size of the square
//	If the first argument can’t be converted to an integer, print “Missing size”
//	You must use the character X to print the square
//	You must use console.log(...) to print all output
//	You are not allowed to use var
//	You must use a loop (while, for, etc.)


const { argv } = require('node:process');

const isNumber = parseInt(argv[2]);
const message = "X";
if (Number(isNumber)) {
	for (let i = 0; i < isNumber; i++) {
		let x = '';
		for (let j = 0; j < isNumber; j++) {
			x+='X';
		}
		console.log(x);
	}
} else {
	console.log("Missing number of occurrences");
}
