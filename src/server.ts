import app from "./app"
import redisClient from "./app/utlis/redis"

const PORT = process.env.PORT || 3000

async function startServer(){

    await redisClient.connect()
    console.log("redis connected");



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})

}
startServer();