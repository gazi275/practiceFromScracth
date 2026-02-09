import expres from "express"
import { json, urlencoded } from "body-parser"
import cors from 'cors'
import helmet from "helmet"
import dotenv from "dotenv";

dotenv.config();



const app = expres()
app.use(helmet())
app.use(expres.json())
app.use(expres.urlencoded({ extended: true }))
app.use(cors())


app.get("/",(req,res)=>{
    res.send("Hello, World!")
})

export default app