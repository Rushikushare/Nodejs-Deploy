import express from 'express';

const app=express();

const port=8080;

   app.get("/",(req,res)=>{
      res.json({msg:"Hello from the server first cicd project its new"});
   })


   app.listen(port, ()=>{
    console.log("Sever is started");
   })