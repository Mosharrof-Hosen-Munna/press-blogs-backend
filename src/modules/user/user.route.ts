
import { Router } from "express";
import { userController } from "./user.controller";
import { Role } from "../../../generated/prisma/enums";
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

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

router.get("/me", authMiddleware.auth(Role.ADMIN,Role.USER,Role.AUTHOR), userController.getUser);

export const userRoutes = router;
