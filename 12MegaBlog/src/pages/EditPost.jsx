import React, { useEffect, useState } from 'react'
import { Container, PostForm } from '../components'
import service from '../appwrite/config'
import { useParams, useNavigate } from 'react-router-dom'

function EditPost() {
  const [posts, setPosts] = useState(null)
  const { slug } = useParams()   // ✅ call useParams as a function
  const navigate = useNavigate()

  useEffect(() => {
    if (slug) {
      service.getPost(slug).then((result) => {   // ✅ closed .then correctly
        if (result) {
          setPosts(result)
        }
      })
    } else {
      navigate('/')
    }
  }, [slug, navigate])

  return posts?(
    <div className='py-8'>
        <Container>
            <PostForm post={posts}/>
        </Container>
    </div>
  ) :null
}

export default EditPost
