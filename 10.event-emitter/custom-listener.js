const EventEmitter = require('events');

class MyCustomEmitter extends EventEmitter{
    constructor(){
        super();
        this.greeting = 'Hello';
    }
    
    greet(name) {
        this.emit("greeting", `${this.greeting}, ${name}`);
    }
}

const myCustomEmitter = new MyCustomEmitter();
myCustomEmitter.on('greeting', (data) => {
    console.log('On Event greet', data);
})

myCustomEmitter.greet("Prince Raj");