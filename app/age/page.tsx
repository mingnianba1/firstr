import prisma from '@/lib/prisma'
import { Suspense } from 'react'
import { createPost, deletePost, changePost } from '@/lib/action/create-post'

export default async function HomePage() {
  return (
    <div className='px-4 py-2'>
      <h1>All post</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <GetAllPost />
      </Suspense>
      <div className='mt-4'>
        <h1>Create post</h1>
        <form className='space-y-4' action={createPost}>
          <input type="text" id='title' name="title" placeholder='Title' className='p-2 border rounded-md' />
          <button type="submit" className='bg-blue-500 text-white p-2 rounded-md'>Create</button>
        </form>
      </div>
    </div>
  )
}

async function GetAllPost() {
  const posts = await prisma.post.findMany()
  if (posts.length === 0) {
    return <div className='px-4 py-2'>No posts</div>
  }

  return (
    <ul className='space-y-2'>
      {posts.map((post) => (
        <li key={post.id} className='flex items-center gap-3'>
          {/* 修改表单：直接显示输入框 */}
          <form action={changePost} className='flex items-center gap-2'>
            <input type='hidden' name='id' value={post.id} />
            <input
              type='text'
              name='title'
              defaultValue={post.title}
              className='p-2 border rounded-md'
            />
            <button type='submit' className='bg-green-600 text-white p-2 rounded-md'>
              Save
            </button>
          </form>

          {/* 删除表单 */}
          <form action={deletePost}>
            <input type='hidden' name='id' value={post.id} />
            <button type='submit' className='bg-red-500 text-white p-2 rounded-md'>
              Delete
            </button>
          </form>
        </li>
      ))}
    </ul>
  )
}