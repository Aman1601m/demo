import express from "express"
import mongoose from "mongoose"
import 'dotenv/config.js'

const app = express();
const PORT = 4000;

const main = async()=>{
    try{
        await mongoose.connect(process.env.MONGIURL);
        console.log('connected');
    }catch(error){
        console.log('error',error);
        
    }
}
main()

app.get ('/',(req,res)=>{
    res.send('hello');
})

app.listen(PORT,()=>{
    console.log(`port live on ${PORT}`);
    
})