import { prisma } from "../../utlis/prisma";
import { login, userInfo } from "./auth.type";
import {compare} from "bcrypt"

const login=async(payload:login)=>{
    const user = await prisma.user.findUnique({
       where:{
        email:payload.email
       }
    })
    if(!user){
        throw new Error("User not found")
    }

    const comparePassword = await compare(user.password,payload.password)
    if(!comparePassword){
        throw new Error("Invalid credentials")
    }

   export  const userInfo:userInfo ={
        email : user.email,
        name : user.name,
        id: user.id,
    }
    const token = await 
    
    }

}