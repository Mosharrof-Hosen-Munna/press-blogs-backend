import express from "express";
import type { Application, Request, Response } from "express";
import cors from "cors";
import config from "./config";
import cookieParser from "cookie-parser";
import httpStatus from "http-status";
import { prisma } from "./lib/prisma";
import { authRoutes } from "./modules/auth/auth.route";
import { userRoutes } from "./modules/user/user.route";

const app:Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({origin: config.app_url, credentials: true}));

app.get("/", (req:Request, res:Response) => {
    res.send("Hello, World!");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/api/user/:id", async(req:Request, res:Response) => {
    const {id} = req.params;
    const user = await prisma.user.findUnique({
        where:{
            id:id as string
        },
        include:{
            profile:true
        },
        omit:{
            password:true
        }
    });

    if (!user) {
        return res.status(httpStatus.NOT_FOUND).json({
            success: false,
            statusCode: httpStatus.NOT_FOUND,
            message: "User not found!"
        });
    }

    res.status(httpStatus.OK).json({
        success: true,
        statusCode: httpStatus.OK,
        message: "User Retrieved successfully!",
        data: user
    });
});

export default app;