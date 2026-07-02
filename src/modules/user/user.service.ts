import { prisma } from "../../lib/prisma"

const getUserFromDB = async(id: string) => {
    const user = await prisma.user.findUniqueOrThrow({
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
    return user
}

const updateProfileIntoDB = async(userId:string,payload:any)=>{
    const {name,bio,profilePhoto} = payload
    const updatedProfile = await prisma.user.update({
        where:{
            id:userId
        },
        data:{
            name,
            profile:{
                update:{
                    bio,
                    profilePhoto
                }
            }
        },
        omit:{
            password:true,

        },include:{
            profile:true
        }
    })

    return updatedProfile
}
export const userService = {
    getUserFromDB,
    updateProfileIntoDB
}