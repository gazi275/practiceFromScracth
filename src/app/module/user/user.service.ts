
import { prisma } from "../../utlis/prisma";
import { Prisma, User } from "../../../../generated/prisma/client";
import redisClient from "../../utlis/redis";

const createUser =async(payload: User)=>{
    const existedUser = await prisma.user.findUnique({
        where :{
            email: payload.email
        }
    })
    if(existedUser){
        throw new Error("User already exists");
    }
    const user =  await prisma.user.create({
        data:payload
    })
    await redisClient.del('usrs:all');
    return user;
}

const getAllUsers =async()=>{
    const cachedUsers = await redisClient.get('usrs:all');
    if(cachedUsers){
        return JSON.parse(cachedUsers);
    }
    const users = await prisma.user.findMany({});

    await redisClient.setEx('usrs:all',500,JSON.stringify(users));
    return users;
}

const getSingle = async(id:String)=>{
    const user = await prisma.user.findUnique({
        where : { id }
    })
    if(!user){
        throw new Error("User not found")
    }

    const result = await prisma.user.findUnique({
        where : { id }
    })

    await redisClient.setEx(`user:${id}`, 500, JSON.stringify(result));

    return result;
}

const updateUser=async(id:String,payload:Prisma.UserUpdateInput)=>{
     const user = await prisma.user.findUnique({
        where : { id }
    })
    if(!user){
        throw new Error("User not found")
    }
    const updateUser = await prisma.user.update({
        where:{ id },
        data: payload
    })
    await redisClient.del(`user:${id}`);
    await redisClient.del('usrs:all');

    await redisClient.setEx(`user:${id}`, 500, JSON.stringify(updateUser));
    return updateUser;
}   

const deleteUser = async(id:String)=>{
    const user = await prisma.user.findUnique({
        where : { id }
    })
    if(!user){
        throw new Error("User not found")
    }
    const deletedUser = await prisma.user.delete({
        where : { id }
    })
    await redisClient.del(`user:${id}`);
    await redisClient.del('usrs:all');
    return deletedUser;
}

export const UserService = {
    createUser,
    getAllUsers,
    getSingle,
    updateUser,
    deleteUser
}