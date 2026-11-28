const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const file = path.join(__dirname, 'applications.json');
app.use(express.json({limit:'30kb'}));
app.use(express.static(path.join(__dirname, '../public')));
function readApplications(){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return [];}}
app.post('/api/applications',(req,res)=>{
 const {jobId,jobTitle,name,email,phone,resume,coverLetter=''}=req.body||{};
 if(!jobId||!name||!email||!phone||!resume)return res.status(400).json({message:'Please fill in the required fields.'});
 if(!/^\d{10}$/.test(phone))return res.status(400).json({message:'Phone number must be 10 digits.'});
 if(name.length>100||email.length>150||coverLetter.length>1500)return res.status(400).json({message:'Some fields are too long.'});
 const apps=readApplications();apps.push({id:Date.now(),jobId,jobTitle,name,email,phone,resume,coverLetter,submittedAt:new Date().toISOString()});
 try{fs.writeFileSync(file,JSON.stringify(apps,null,2));res.status(201).json({message:'Application submitted successfully!'});}catch{res.status(500).json({message:'Unable to save application right now.'});}
});
app.get('/api/applications',(req,res)=>res.json(readApplications()));
app.listen(PORT,()=>console.log(`CareerConnect running at http://localhost:${PORT}`));
