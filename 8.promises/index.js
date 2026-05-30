function delayFn(time){
    return new Promise((resolve)=> {
        setTimeout(resolve, time);
    })
}

console.log('Promise starts');
delayFn(2000).then(()=> console.log('promise resolved after 2 sec'));
console.log('end');

function divideFn(num1, num2){
    return new Promise((resolve, reject)=> {
        if(num2 === 0) {
            reject('Can not perform division by zero');
        } else {
            resolve (num1/num2);
        }
    })
}

divideFn(10,0)
    .then ((res)=> console.log('res', res))
    .catch((err)=>console.log('err', err));