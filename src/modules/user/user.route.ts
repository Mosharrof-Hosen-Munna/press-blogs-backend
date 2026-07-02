
import { Router } from "express";
import { userController } from "./user.controller";
import { Role } from "../../../generated/prisma/enums";
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();


router.get("/me", authMiddleware.auth(Role.ADMIN,Role.USER,Role.AUTHOR), userController.getUser);

router.put('/my-profile',authMiddleware.auth(Role.ADMIN,Role.USER,Role.AUTHOR),userController.updateProfile)

export const userRoutes = router;
