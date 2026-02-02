
// file system modules

// 1. fs.readfile(path, options, callback)
// 2. fs.writefile(file, data, options, callback)
// 3. fs.appendfile(file, data, options, callback)
// 4. fs.unlink(path, callback)

//examples for each :


//for fs.readfile -- create one file with data example.text and read it using fs.readfile
// three arugments: (filename, string conversion encoded(utf8), callbackfn)

const fs = require('fs');
fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
    }
    else {
        console.log(data);
    }})


//for fs.writefile -- create one file with data example2.text and write data using fs.writefile
// three arugments: (filename, data to be written, callbackfn)

const content = 'Node js write file example'

fs.writeFile('example2.txt', content, (err)=>{
    if (err){
        console.log(err);
    }
    console.log("File written successfully")
    
})

//for fs.rename -- rename example2.text to example3.text
fs.rename('example2.txt', 'example3.txt', (err)=>{
    if (err){
        console.log(err);
    }
    console.log("File renamed successfully")
})

//for fs.unlink -- delete example3.text
fs.unlink('example3.txt', (err)=>{
    if (err){   
        console.log(err);
    }
    console.log("File deleted successfully")
})