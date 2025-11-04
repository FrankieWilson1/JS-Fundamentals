const { argv } = require('node:process');

if (!argv[2]) {
	console.log('No argument');
} else if (argv[2]) {
	console.log(`${argv[2]}`)
}
