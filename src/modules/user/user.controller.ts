import jwt, { type JwtPayload } from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import config from "../../config";
import { jwtUtils } from "../../utils/jwt";
import { userService } from "./user.service";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";

const getUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
   

    const profile = await userService.getUserFromDB(req.user?.id as string);

    sendResponse(res, {
      message: "profile retrive succesful",
      statusCode: status.OK,
      success: true,
      data: profile,
    });
  },
);

const updateProfile = catchAsync( async (req: Request, res: Response, next: NextFunction) =>{
    const {id } = req.user as JwtPayload
    const payload = req.body

    const updatedProfile = await userService.updateProfileIntoDB(id,payload)

    sendResponse(res, {
        message: "Profile updated successfully",
        statusCode: status.OK,
        success: true,
        data: updatedProfile
    });
})
export const userController = {
  getUser,
  updateProfile
};
