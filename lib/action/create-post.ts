'use server'
import prisma from "../prisma"  
import { revalidatePath } from "next/cache"

// export default async function createPost(formData: FormData) {
//     const title = formData.get('title') as string
//     await prisma.post.create({
//         data: {
//             title
//         }
//     })
//     revalidatePath('/age')
// }

export  async function createPost(formData: FormData) {
    const title = formData.get('title') as string
    await prisma.post.create({
        data: {
            title
        }
    })
    revalidatePath('/age')
}

export  async function deletePost(formData: FormData) {
    const id = formData.get('id') as string
    await prisma.post.delete({
        where: {
            id
        }
    })
    revalidatePath('/age')
}

export async function changePost(formData: FormData) {
    const title = formData.get('title') as string
    const id = formData.get('id') as string
    await prisma.post.update({
        where: {
            id
        },
        data: {
            title
        }
    })
}