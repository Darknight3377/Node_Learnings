const lodash = require('lodash');
const names = ['prince', 'raj', 'test'];

const capitalize = lodash.map(names, lodash.capitalize);

console.log(capitalize);