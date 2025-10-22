const fs = require('fs');

function createRecord(record){
    fs.appendFileSync('./Docs/file.txt', record+"\n",'utf-8');
    console.log("Record Added: ", record);
}



function readRecords(){
    if(!fs.existsSync('./Docs/file.txt')){
        return console.log('no data yet!');
    }
    const data = fs.readFileSync('./Docs/file.txt', 'utf-8').trim();
    if (!data) return console.log("No Records TO sHOW");
    const records = data.split("\n");
    console.log("All Records : ");
    records.forEach((rec,i)=>{
        console.log(`${i+1}:${rec}`);
    });}



    function updateRecord(index, newRecord){
        if(!fs.existsSync('./Docs/file.txt')) return console.log('No Data Yet');
        let records = fs.readFileSync('./Docs/file.txt', 'utf-8').trim().split("\n");
        if (index < 1 || index > records.length){
            console.log('invalid index');
            return;
        }
        const old = records[index-1];
        records[index = 1] = newRecord;
        fs.writeFileSync('./Docs/file.txt', records.join("\n")+ 'utf-8');
console.log(`updated record "${index}" "${old}" -> "${newRecord}"`);
    }

   

    function deleteRecord(index){
        if(!fs.existsSync('./Docs/file.txt')) return console.log("No Data to show yet");

        let records = fs.readFileSync('./Docs/file.txt', 'utf-8').trim().split("\n");

        if(index<1||index>records.length){
console.log('invalid index');
return;

        };
        records.splice(index-1,1);
        fs.writeFileSync('./Docs/file.txt', records.join("\n"));
        console.log('record.deleted');
    }

    // deleteRecord(2);

    createRecord("aj");
createRecord("Papa Ryan");
createRecord("Mami Boton");
    readRecords();
     updateRecord(3,"Louise");
     deleteRecord(4);