import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import config from "../../config";
import type { RegisterUserPayload } from "./auth.interface";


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

  // await prisma.profile.create({
  //     data:{
  //         userId: createdUser.id,
  //         bio: "",
  //         profilePhoto: ""
  //     }
  // });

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

export const authService = {
  registerUserIntoDB,
};
