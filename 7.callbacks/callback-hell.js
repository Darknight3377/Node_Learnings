const fs = require("fs");

fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("Async file dataa", data);

  const modifiedData = data.toUpperCase();
  fs.writeFile("output.txt", modifiedData, (err) => {
    if (err) throw err;
    console.log("new file created");
    fs.appendFile('output.txt', "\nThis is new line added", (err) => {
      console.log("new line added to async file");
      fs.readFile('output.txt', "utf8", (err, updatedData) => {
        if (err) throw err;
        console.log("Async file updated dataa", updatedData);
      });
    });
  });
});
