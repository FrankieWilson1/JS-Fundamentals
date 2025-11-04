const { argv } = require('node:process');

const isNumber = parseInt(argv[2])

if (Number(isNumber)) {
	console.log(`My number: ${isNumber}`);
} else {
	console.log("Not a number");
}
