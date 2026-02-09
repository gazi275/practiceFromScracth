import { NextFunction, Request, Response } from "express"

export const catchAsync =(fn: Function)=> {
    return async(req:Request,res:Response,next:NextFunction)=>{
        Promise.resolve(fn(req,res,next)).catch(next) 
    }
}