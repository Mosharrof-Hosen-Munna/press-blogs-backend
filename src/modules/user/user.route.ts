import { Router, type NextFunction, type Request, type Response } from "express";
import { userController } from "./user.controller";

const router = Router();

router.get("/me", (req: Request, res: Response,next:NextFunction) => {

}, userController.getUser);

export const userRoutes = router;
