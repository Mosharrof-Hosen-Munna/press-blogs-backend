import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import config from "../../config";
import { jwtUtils } from "../../utils/jwt";
import { userService } from "./user.service";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";

const getUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { accessToken } = req.cookies;

    const verifiedUser = jwtUtils.verifyToken(
      accessToken,
      config.jwt_access_secret,
    );

    if (typeof verifiedUser === "string") throw new Error(verifiedUser);

    const profile = await userService.getUserFromDB(verifiedUser.id);

    sendResponse(res, {
      message: "profile retrive succesful",
      statusCode: status.OK,
      success: true,
      data: profile,
    });
  },
);
export const userController = {
  getUser,
};
