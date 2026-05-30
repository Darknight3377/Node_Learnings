// module.exports -> export
//require -> import

const firstModule = require('./first-module');
console.log(firstModule.add(2,3))

try {
    console.log('Trying to divide');
    let res = firstModule.divide(9,3);
    console.log(res);
} catch(err){
    console.log('Caught an error ', err.message)
}


//module wrapper - node js will create a wrapper like this when we export 
