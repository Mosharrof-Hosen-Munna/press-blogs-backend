import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import config from "../../config";
import type { ILoginUserPayload, RegisterUserPayload } from "./auth.interface";
import jwt, { type SignOptions } from "jsonwebtoken"
import { jwtUtils } from "../../utils/jwt";

const registerUserIntoDB = async (payload: RegisterUserPayload) => {
  const { name, email, password } = payload;
  const isUserExists = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
  if (isUserExists) {
    throw new Error("User already exists!");
  }

  const hashedPassword = await bcrypt.hash(
    password,
    Number(config.bycript_salt_rounds),
  );

  const createdUser = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      profile: {
        create: {},
      },
    },
  });

  const user = await prisma.user.findUnique({
    where: {
      id: createdUser.id,
      email: createdUser.email || email,
    },
    include: {
      profile: true,
    },
    omit: {
      password: true,
    },
  });
  return user;
};

// login user controller
const loginUserFromDB = async (payload: ILoginUserPayload) => {
  const { email, password } = payload;

  const existUser = await prisma.user.findUniqueOrThrow({
    where: {
      email: email,
    },
  });

  const isPasswordMatched = await bcrypt.compare(password, existUser.password);

  if (!isPasswordMatched) {
    throw new Error("Invalid Credential");
  }
  const {id,name, role} = existUser

  const jwtPayload = {
    id:id,
    name:name,
    email:existUser.email,
    role:role

  }

  const accessToken = jwtUtils.createToken(jwtPayload,config.jwt_access_secret,config.jwt_refresh_expiration as SignOptions)
  
  const refreshToken = jwtUtils.createToken(jwtPayload,config.jwt_refresh_secret,config.jwt_refresh_expiration as SignOptions)

  return {accessToken,refreshToken};
};

export const authService = {
  registerUserIntoDB,
  loginUserFromDB,
};
