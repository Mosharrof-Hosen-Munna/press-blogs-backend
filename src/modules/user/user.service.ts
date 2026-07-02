import { prisma } from "../../lib/prisma"

const getUserFromDB = async(id: string) => {
    const user = await prisma.user.findFirstOrThrow({
        where:{
            id:id
        },
        omit:{
           password:true
        },
        include:{
            profile:true
        }
    })
    console.log(user)
    return user
}

export const userService = {
    getUserFromDB
}