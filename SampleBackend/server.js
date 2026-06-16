import express from 'express'
import { log } from 'node:console'
import router from './router/router.js'
import cors from 'cors'
import connectDb from './db/db.js'

const app = express()
const PORT=3000;
app.use(cors({
    origin: "http://localhost:5173",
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