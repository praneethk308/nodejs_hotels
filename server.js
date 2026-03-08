const express=require('express');
const app=express();
const db=require('./db');

const bodyParser=require('body-parser');
app.use(bodyParser.json());

const Person=require('./models/person');

const menuitem=require('./models/menu');

app.get('/',(req,res)=>{
    res.send("welcome to the server praneeth bro!")
})

app.post('/person',async(req,res)=>{
    try{
        const data=req.body;
        const newPerson=new Person(data);
        const savedPerson=await newPerson.save();
        console.log("data saved");
        res.status(200).json(savedPerson);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal error'});
    }
}
)

app.get('/person',async(req,res)=>{
    try{
        const data=await Person.find();
        console.log("data fetched");
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal error of getting'});
    }
}
)
app.post('/menu',async(req,res)=>{
    try{
        const menudata=req.body;
        const newmenuitem=new menuitem(menudata);
        const savedmenuitem= await newmenuitem.save();
        console.log("data saved");
        res.status(200).json(savedmenuitem);
    }
    catch(err){
        console.log(err);
        res.send(500).json({error:"internal error"});
    }
})

app.get('/menu',async(req,res)=>{
    try{
        const menudata= await menuitem.find();
        console.log('data fetched');
        res.status(200).json(menudata);
    }
    catch(err){
            console.log(err);
            res.send(500).json({error:"internal error"});
        }
    }
)
app.listen(3000,()=>{
    console.log("your in the 3000 server bro");
});
