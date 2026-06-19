import express from 'express'
import { log } from 'node:console'
import dotenv from 'dotenv'
import router from './router/router.js'
import cors from 'cors'
import connectDb from './db/db.js'

dotenv.config();

const app = express()
const PORT = process.env.PORT || 3000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.use(cors({
    origin: FRONTEND_ORIGIN,
    credentials: true
}));
app.use(express.json())
connectDb()
app.use('/api/',router)


// app.get('/',(req,res)=>{
//     res.send('the world is saying hello')
// })
// app.get('/world',(req,res)=>{
//     res.send('the hello is saying world')
// })

app.listen(PORT,()=>{
    console.log('running at http://localhost:3000');
    
})
export default app;