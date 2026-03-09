import app from "./src/app.js"
import mongoose from "mongoose"


// import dns from "node:dns/promises"
// dns.setServers(["8.8.8.8","8.8.4.4"]) 


// ye 22 node version ki vajah se lihna pda ye  agr ye nhi likhna hai toh node 18 versrion download krlo



async function ConnetToDB(){
    await mongoose.connect("mongodb://server:Sr0vZv8Z9XuXgSI4@ac-avukadw-shard-00-00.ybftrro.mongodb.net:27017,ac-avukadw-shard-00-01.ybftrro.mongodb.net:27017,ac-avukadw-shard-00-02.ybftrro.mongodb.net:27017/day3?replicaSet=atlas-odlg0e-shard-0&ssl=true&authSource=admin")
console.log("server is connected to DB")
}

ConnetToDB()


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
