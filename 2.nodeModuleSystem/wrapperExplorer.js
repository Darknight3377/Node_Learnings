console.log('Node module wrapper');

console.log('filename in wrapperExploreer', __filename);
console.log('dirname inwrapperExploreer', __dirname);

module.exports.greet = function (name) {
    console.log(`Hello ${name}`)
}