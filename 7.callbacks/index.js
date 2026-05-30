const fs = require('fs');
function person (name, callBack){
    console.log(`Hello ${name}`);
    callBack();
}

function address(){
    console.log('India');
}

person('Prince Raj', address);

//other example is read file
    fs.readFile('input.txt', 'utf8', (err, data)=>{
        if(err) throw err;
        console.log('Async file dataa', data);
    });
