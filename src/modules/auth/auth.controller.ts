import httpStatus from "http-status";

import type { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";



// const registerUser = async (req: Request, res: Response) => {
//   try {
//     const payload = req.body;
//     const user = await authService.registerUserIntoDB(payload);
//     res.status(httpStatus.CREATED).json({
//       success: true,
//       statusCode: httpStatus.CREATED,
//       message: "User registered successfully!",
//       data: user,
//     });
//   } catch (error: any) {
//     res.status(httpStatus.BAD_REQUEST).json({
//       success: false,
//       statusCode: httpStatus.BAD_REQUEST,
//       message: "User registration failed!",
//       error: (error as Error).message,
//     });
//   }
// };



const registerUser = catchAsync(async (req: Request, res: Response,next: NextFunction) => {
  const payload = req.body;
  const user = await authService.registerUserIntoDB(payload);
  // res.status(httpStatus.CREATED).json({
  //   success: true,
  //   statusCode: httpStatus.CREATED,
  //   message: "User registered successfully!",
  //   data: user,
  // });
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "User registered successfully!",
    data: {user},
  });
});

export const authControllers = {
  registerUser,
};
