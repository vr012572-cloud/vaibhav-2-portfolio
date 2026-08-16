import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const app=express(); const PORT=process.env.PORT||5000;
app.use(cors()); app.use(express.json()); app.use('/uploads',express.static(path.join(__dirname,'uploads')));
const readJSON=(f)=>JSON.parse(fs.readFileSync(path.join(__dirname,'data',f),'utf8'));
app.get('/api/profile',(req,res)=>res.json({name:'Vaibhav Rathod',role:'B.Tech IT Student • Aspiring Software Engineer',bio:'I build practical software projects and love learning Java, DSA, full-stack development and data technologies.',location:'Maharashtra, India',email:'your-email@example.com',github:'https://github.com/',linkedin:'https://www.linkedin.com/'}));
app.get('/api/projects',(req,res)=>res.json(readJSON('projects.json')));
app.get('/api/skills',(req,res)=>res.json(['Java','Python','JavaScript','React','Node.js','MongoDB','SQL','Git & GitHub','DSA','Android / Jetpack Compose','HTML & CSS']));
app.post('/api/contact',(req,res)=>{const {name,email,message}=req.body||{}; if(!name||!email||!message)return res.status(400).json({message:'Name, email and message are required.'}); const file=path.join(__dirname,'data','messages.json'); let items=[]; if(fs.existsSync(file))items=JSON.parse(fs.readFileSync(file)); items.push({id:Date.now(),name,email,message,createdAt:new Date().toISOString()}); fs.writeFileSync(file,JSON.stringify(items,null,2)); res.status(201).json({message:'Thanks! Your message was received.'});});
const upload=multer({dest:path.join(__dirname,'uploads')}); app.post('/api/upload-photo',upload.single('photo'),(req,res)=>{if(!req.file)return res.status(400).json({message:'Photo is required'}); res.json({message:'Photo uploaded',url:`/uploads/${req.file.filename}`});});
const clientDist=path.join(__dirname,'../client/dist'); if(fs.existsSync(clientDist)){app.use(express.static(clientDist));app.use((req,res)=>res.sendFile(path.join(clientDist,'index.html')))}
app.listen(PORT,()=>console.log(`Portfolio backend running on http://localhost:${PORT}`));
