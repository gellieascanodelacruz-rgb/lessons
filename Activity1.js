// const fs = require('fs');

//     function createFolder(){
//         if(!fs.existsSync('./Activity1')){
//             fs.mkdir('./Activity1' , (err)=>{
//                 if(err){
//                     console.log("Nagiisip ka ba?")
//                 } else {
//                     console.log("Wow right code...As it should be");
//                 }
//             });
//         } else {
//             console.log("tf you doing? Folder is Already Created");
//         }
//     }

//     // function CreatingFile (){
//     //     if(!fs.existsSync('./ACITVITY1/info.txt')){
//     //         fs.createWriteStream('./ACTIVITY1/info.txt', (err) =>{
//     //             if(err){
//     //                 console.log("Wrong");
//     //             } else {
//     //                 console.log("file created");
//     //             }
//     //         });
//     //     } else {
//     //         console.log("File Already Created");
//     //     }
//     // }

//     // const fs = require('fs');

// function CreatingFile() {
//     if (!fs.existsSync('./ACTIVITY1/info.txt')) {
//         fs.createWriteStream('./ACTIVITY1/info.txt', (err) => {
//                 console.log("File created");
//         });
//     } else {
//         console.log("File Already Created");
//     }
// }


// function CreateFile(){
//     if(!fs.existsSync('./Activity1/Poo.txt')){
//         fs.createWriteStream('./Activity1/Poo.txt' , (err)=>{
//             console.log("itu na");
//         });
//     }
// }


// function WriteOnFile(){
//     fs.writeFile("./Activity1/Pee.txt","THEY AIN GOT NOTHING ON YOU BRUH",()=>{
//         console.log("FR");
//     });
// }
// WriteOnFile();


const fs = require('fs');

function CreateFolder(){
    if(!fs.existsSync("./ACT1")){
        fs.mkdir("./ACT1",(err)=>{
            console.log("folder Created");
        });
    }
}

function CreateFile(){
    if(!fs.existsSync("./Act1/BEFR.txt")){
        fs.createWriteStream("./Act1/BEFR.txt", (err)=>
        {
            console.log("File Created")
        });
    }
}

function WriteOnFile1(){
    fs.writeFile("./Act1/BEFR.txt", "Mama Mo", ()=>{
        console.log("blue");
    });

}

function createRecord(record){
    fs.appendFile("./Act1/BEFR.txt","\n"+record,(err)=>{
        console.log("yun na yon?");
    });
}

function addRecord(rec){
    fs.appendFile("./Act1/BEFR.txt","\n"+rec,(ERR)=>{
        console.log("yoko pumasok");
    });
}


// function readRecord(){
//     if(!fs.existsSync("./Act1/BEFR.txt")){
//         return console.log("NO FILE/RECORDS YET");
//     }
//     const data = fs.readFileSync("./Act1/BEFR.txt",'utf-8').trim();
//     if(!data) return console.log("NANETO WALA PA NGA EH");
//     const records = data.split("\n");
//     records.forEach((rec,i)=>{
//         console.log(`${i+1}:${rec}`);
//     });


// }

function readRecord(){

    if(!fs.existsSync("./Act1/BEFR.txt")) {
        return console.log ("oops no file");
    }
    const data = fs.readFileSync("./Act1/BEFR.txt",'utf-8').trim();
    if(!data) return console.log("wala pa");
    const records = data.split("\n");
    records.forEach((rec,i)=>{
        console.log(`${i+1}:${rec}`);
    });

}

function readFayl(){
    if(!fs.existsSync("./Act1/BEFR.txt")){
        return console.log("wit");
    }

    const data = fs.readFileSync("./Act1/BEFR.txt", 'utf-8').trim();
    if(!data) return console.log("Walang data");
    const records = data.split("\n");
    console.log("THIS IS THE RECORDS")
    records.forEach((rec,i)=>{
        console.log(`${i+1}:${rec}`);
    });
}
// readFayl();
// readRecord();

// addRecord("Gellie:");
// createRecord("Papa Mo");



//simulation1

// const fs = require ('fs');

function CreateFolder(){
    if(!fs.existsSync("./Acti")){
        fs.mkdir("./Acti",(err)=>{
            console.log ("ye");
        });
    }
}

function CreateFile(){
    if(!fs.existsSync("./Acti/info.txt")){
        fs.createWriteStream("./Acti/info.txt",(err)=>{
            console.log("NAGAWA Na");
        })
    }
}

function WriteOnFile(){
    fs.writeFile("./Acti/info.txt", "BRO AYOKO NA", ()=>{
        console.log("ikr");
    });
}


// CreateFile();
// CreateFolder();

function CreateRecord(record){
    fs.appendFile("./Acti/BEFR.txt", "\n"+record, (err)=>
    {
        console.log (`New Record Added: $record`);
    });
}

CreateRecord("jeff");