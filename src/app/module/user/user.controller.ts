import { Request, Response } from "express";
import { catchAsync } from "../../utlis/catchAsync";
import { UserService } from "./user.service";
import sendResponse from "../../utlis/sendResponse";


const createUser = catchAsync(async (req:Request,res:Response) => {
    const data = req.body;
    const user = await UserService.createUser(data);

    sendResponse(res,{
        statusCode: 201,
        success:true,
        message: "User created successfully",
        data: user
});
});

const getAllUsers = catchAsync(async (req:Request,res:Response) => {
    const users = await UserService.getAllUsers();
    sendResponse(res,{
        statusCode: 200,
        success:true,   
        message: "Users retrieved successfully",
        data: users
    });
});

const getSingleUser = catchAsync(async (req:Request,res:Response) => {
    const id = req.params.id as string;
    const user = await UserService.getSingle(id);
    sendResponse(res,{
        statusCode: 200,
        success:true,
        message: "User retrieved successfully",
        data: user
    });
});
const updateUser = catchAsync(async (req:Request,res:Response) => {
    const id = req.params.id as string;
    const data = req.body;
    const user = await UserService.updateUser(id,data);
    sendResponse(res,{
        statusCode: 200,
        success:true,
        message: "User updated successfully",
        data: user
    });
});

const deleteUser = catchAsync(async (req:Request,res:Response) => {
    const id = req.params.id as string;
    const user = await UserService.deleteUser(id);
    sendResponse(res,{
        statusCode: 200,
        success:true,
        message: "User deleted successfully",
        data: user
    });
});

export const UserController = {
    createUser,
    getAllUsers,    
    getSingleUser,
    updateUser,
    deleteUser
};