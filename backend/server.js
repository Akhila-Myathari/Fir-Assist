import express from 'express'
import { config } from 'dotenv';
import dbconnection from './config/dbConfig.js';
import router1 from './routes/userRoute.js';
import router2 from './routes/synopses.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';

config();
dbconnection();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin:'http://localhost:5173',credentials:true}))

const PORT = process.env.PORT;

app.use('/api/user',router1);
app.use('/api/synopses',router2)

app.get('/',(req,res)=>{
    res.send("HELLO");
})


app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
});