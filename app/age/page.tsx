import React from 'react'
import prisma from '@/lib/prisma'
import { Suspense } from 'react'
import createPost from '@/lib/action/create-post'


export default async function HomePage() {
  return (
    <div className='px-4 py-2'>
      <h1>All post</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <GetPosts />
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

async function GetPosts() {
  const posts = await prisma.post.findMany()
  if(posts.length === 0) {
    return (
      <div className='px-4 py-2'>No posts</div>
    )
  }
  return (
    <div className='space-y-4'>
      {
        posts.map((post) => (
          <div key={post.id}>
            <p>{post.title}</p>
          </div>
        ))
      }
    </div>
  )
}