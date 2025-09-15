import React, { useState, useEffect } from 'react'
import service from '../appwrite/config'
import { Container, PostCard } from '../components'

function AllPosts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    service.getAllPost([]).then((result) => {   // match function name
      if (result) {
        setPosts(result.documents)
      }
    })
  }, [])

  return (
    <div className=" w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div className='p-2 w-1/3' key={post.$id}>
                 <PostCard  {...post} />
            </div>
           
          ))}
        </div>
      </Container>
    </div>
  )
}

export default AllPosts
