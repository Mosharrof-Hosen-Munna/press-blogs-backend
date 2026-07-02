import httpStatus  from 'http-status';
import type { NextFunction, Request, Response } from "express"
import config from '../config';
import { jwtUtils } from '../utils/jwt';
import { catchAsync } from '../utils/catchAsync';
import type { JwtPayload } from 'jsonwebtoken';
import type { Role } from '../../generated/prisma/enums';
import { prisma } from '../lib/prisma';


declare global{
    namespace Express {
        interface Request {
            user?:{
                email:string,
                name:string,
                id:string,
                role:string
            }
        }
    }
}


const auth = (...requiredRole:Role[])=>{
    return catchAsync( async(req:Request,res:Response,next:NextFunction)=>{ 

        const token = req.cookies.accessToken || (req.headers.authorization?.startsWith("Bearer ")? req.headers.authorization?.split(' ')[1]: req.headers.authorization)
        console.log(token)
        if(!token){
            throw new Error("you are not login! please login")
        }

    const verifiedToken = jwtUtils.verifyToken(
      token,
      config.jwt_access_secret,
    );

    if(!verifiedToken.success){
        throw new Error(verifiedToken.error)
    }
   

    if (typeof verifiedToken === "string") throw new Error(verifiedToken);

     const {id, email,role, name} = verifiedToken.data as JwtPayload

     console.log(role,requiredRole)

    if(!requiredRole.includes(role)){
        return res.status(403).json({
            success:false,
            statusCode: httpStatus.FORBIDDEN,
            message:"permission denaid"
        })
    }

    const userExists = await prisma.user.findUnique({
        where:{
            id:id
        }
    })

    if(!userExists){
        throw new Error("user not found!")
    }
    if(userExists.activeStatus === "BLOCKED"){
        throw new Error("Your account is blocked. Please contact customer support!")
    }

    req.user = {
        name,
        email,
        id,
        role
    }
    next()
    })
}

export const authMiddleware = {
    auth
}