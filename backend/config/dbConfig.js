import mongoose from 'mongoose';

const dbconnection = async()=>{
    try{
        const con = await mongoose.connect(process.env.dbString);
        console.log("database connected");
    }catch(err){
        console.log(err);
    }
}
export default dbconnection;