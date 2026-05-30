//always returns promise, pauses execution
function delayFn(time){
    return new Promise((resolve)=> {
        setTimeout(resolve, time);
    })
}

console.log('Promise starts');

async function delayGreet(name) {
    await delayFn(2000);
    console.log('Hello ',name);
}

await delayGreet('Prince')
console.log('end');

async function divide(num1, num2) {
    try {
        if(num2 === 0) throw new Error('cannot divide by zero');
        return num1/num2;
    } catch (err) {
        console.error('Error: ', err);
        return null;
    }
}

async function mainFn() {
    console.log(await divide(10,2));
    console.log(await divide(10,0));
}

mainFn();