import httpStatus from 'http-status';
import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import config from "../../config";
import type { Request, Response } from "express";

const registerUser = async(req:Request, res:Response) => {
    const {name, email, password } = req.body;
    
    const isUserExists = await prisma.user.findUnique({
        where:{
            email: email
        }
    })
    if(isUserExists){
        throw new Error("User already exists!");
    }

    const hashedPassword = await bcrypt.hash(password, Number(config.bycript_salt_rounds));

    const createdUser = await prisma.user.create({
        data:{
            name,
            email,
            password: hashedPassword
        }
    });

    await prisma.profile.create({
        data:{
            userId: createdUser.id,
            bio: "",
            profilePhoto: ""
        }
    });

    const user = await prisma.user.findUnique({
        where:{
            id:createdUser.id,
            email: createdUser.email || email
        },
        include:{
            profile:true
        }
    })

    res.status(httpStatus.CREATED).json({
        success: true,
        statusCode: httpStatus.CREATED,
        message: "User registered successfully!",
        data: user
    });
}

export const authControllers = {
    registerUser
}