import express from "express";
import morgan from "morgan";
import noteModel from "./models/note.model.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors())


app.post("/notes",async(req,res)=>{
    const {title,description}=req.body


  await  noteModel.create({
        title:title,
        description:description
    })

    res.status(201).json({
        message:"note created succesfully"
    })
})




app.get("/notes",async(req,res)=>{
    const notes=await noteModel.find(
        // title:"test 1",
        // description: "test description 1"

     
) // find method sabhi resources ko array of object me show krwadega aur ye find array wala find method nhi hai ye find method moongose package ka 

    
    console.log(notes)

    res.status(200).json({
        message:"notes fetched succesfullly",
        notes
    })
})


// delete api -- delete/notes/:id

app.delete("/notes/:id",async(req,res)=>{

    await noteModel.findByIdAndDelete(req.params.id)

    res.status(200).json({
        message:"Notes deleted successfully",
     
        
    })
})




app.patch("/notes/:id",async(req,res)=>{

    const id=req.params.id

    const {title,description}=req.body

    await noteModel.findByIdAndUpdate(id,{title,description})
   

    res.status(200).json({
        message:"updated description"
    })
})
export default app;


// day 3 task  using find one method 


// app.get("/notes/:id",async(req,res)=>{
//     const id=req.params.id
//  const notes= await noteModel.findOne({
//     _id:id
//  })

// console.log(notes)
//  res.status(200).json({
//     message:"single note by id fetched",
//     notes
    

//  })
// })