import { userInfo } from "../module/auth/auth.type";
import jwt, { SignOptions } from "jsonwebtoken"
import ms from "ms";



export const generateToken = async(payload:userInfo)=>{
    const expiresIn: ms.StringValue = process.env.JWT_EXPIRES_IN as ms.StringValue;

    const options: SignOptions = {
    expiresIn: expiresIn ,
    algorithm: "HS256",
  };
    const token = await jwt.sign(payload, process.env.JWTSECRET!, options)

}