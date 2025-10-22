const fs = require('fs');

function createFolder(){
    if (!fs.existsSync("./trying")){
        fs.mkdir("./trying", (err)=>{
            if (err){
                console.log(err);
            } else {

                console.log("Folder Created");
            }   
             });
    }
}

function createFile(){
    if (!fs.existsSync("./trying/info.txt")){
        fs.createWriteStream("./trying/info.txt",(err)=>{
            if(err){
                console.log(err);
            } else {
                console.log("File Created");
            }
        });
    }
}

function addRecord(record){
        fs.appendFile("./trying/info.txt", "\n"+record , (err)=>{
        if(err){
            console.log("Somethings Wrong");
        } else {
            console.log(`New Record Added : ${record}`);
        }
        });
    
}

function readRecord(){
    if(!fs.existsSync("./trying/info.txt")){
        return console.log("No File Yet");
    }
    const data = fs.readFile("./trying/info.txt", 'utf-8').trim();
    if(!data) return ("No Records Yet");
    const record = data.split("\n");
    record.forEach((rec,i)=>{
        console.log(`${i}. ${rec}`);
    });
}

// createFolder();
// createFile();
// addRecord("Gellie");
readRecord();