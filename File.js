const fs = require('fs');

//RETRIEVE

// fs.readFile('./Docs/file.txt', (err, data)=> {
// if(err){
//     console.log(err);
// } console.log(data.toString());
// });
// 

//WRITE


// fs.writeFile ('./Docs/file.txt', "LEARNING WEB AGAIN", ()=> {
// console.log("weh");
// });
// fs.writeFile('./Docs/file.txt',"Learning" ,()=>{
//     console.log("succesfully write");
// });
// fs.appendFile('./Docs/file.txt', "\nI'm so Good at It\n And I'm better", ()=>{
//     console.log("Hell YEah");
// })
// if (!fs.existsSync('/assets')){
//     fs.mkdir('./assets',(err)=>{
//         if (err){
//             console.log(err); 
//         } 
//         console.log("folder created!");
//     });
// } else {
// fs.rmdir('./assets',(err)=>{
//   if (err){
//             console.log(err); 
//         } 
//         console.log("folder created!");
// });
// }
// if(!fs.existsSync('./Docs/file.txt')){
//     fs.unlink('./Docs/file.txt',(err)=> {
//         if(err){
//             console.log(err);
//         } console.log('file deleted!');
//     });
// }
// if (!fs.existsSync('./Docs/file.txt')){
//     fs.createWriteStream('./Docs/file.txt',(err)=>{
//         if(err){
//             console.log(err);
//         }
//         console.log("created");
//     })
// }
// //rmdir = remove directory
// // mkdir = make directory

function CreatingFolder (){
if (!fs.existsSync('/CRUD')){
    fs.mkdir('./CRUD',(err)=>{

        if (err){
            CreatingFile();
        } else {
              console.log("folder created!");
        }
      
    });
}

}

function CreatingFile(){
if(!fs.existsSync('./CRUD/blog2.txt')){
    fs.createWriteStream('./CRUD/blog1.txt', (err)=>{
        
        console.log('file was created');
        
    });
} else {
    WritingFile();
}

}

function WritingFile(){
    fs.writeFile('./CRUD/blog.txt',"I love Developing Websites" ,()=>{
        console.log("succesfully write");
        });

        fs.readFile('./CRUD/blog.txt', (err, data)=> {
if(err){
    console.log(err);
} console.log(data.toString());
});
}


function AppendingFile(){
fs.appendFile('./CRUD/blog.txt', "\nI Love IT 305", ()=>{
    console.log("appended");
});
}





function DeletingFile(){
if(fs.existsSync('./CRUD/blog.txt')){
    fs.unlink('./CRUD/blog.txt',(err)=> {
        if(err){
            console.log("Somethings Wrong"+ err);
        } else {
            console.log('file deleted!');
        } 
    });
}

}


function DeletingFolder(){
if (fs.existsSync('./CRUD')){
  fs.rmdir('./CRUD',(err)=>{
        if (err){
            console.log("May Error Nga "+err); 
        } else {
            console.log("foler Deleted!");
        }
        
    });
}
}

CreatingFile();






// utf = translates code into string
// appendFileSync