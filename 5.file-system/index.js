const fs = require('fs');
const path = require('path');

const dataFolder = path.join(__dirname, "data");

if(!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
    console.log('DataFolder created');
}

const filePath = path.join(dataFolder,"example.txt");
//sync way of creating the file
fs.writeFileSync(filePath, "Hello from nodejs");
console.log('File created successfully');

const readFileContent = fs.readFileSync(filePath, 'utf8');
console.log('File content', readFileContent);

fs.appendFileSync(filePath, '\nThis is a new line added')
console.log('File updated')


//async way of creating the file
const asyncFilePath = path.join(dataFolder, 'async-example.txt');
fs.writeFile(asyncFilePath, "Hello async node js", (err)=> {
    if(err) throw err;
    console.log('Async file created');
    fs.readFile(asyncFilePath, 'utf8', (err, data)=>{
        if(err) throw err;
        console.log('Async file dataa', data);

        fs.appendFile(asyncFilePath, '\nThis is new line added', (err)=> {
            console.log('new line added to async file');

            fs.readFile(asyncFilePath, 'utf8', (err, updatedData)=>{
                if(err) throw err;
                console.log('Async file updated dataa', updatedData);
            })
        })
    }) 
})