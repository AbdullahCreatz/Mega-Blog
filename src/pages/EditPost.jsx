import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, PostForm } from '../components/index'
import { useParams } from 'react-router-dom'
import postService from '../../appwrite/config'

function EditPost() {

    const { slug } = useParams()
    const [post, setPost] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await postService.getPost(slug)
                setPost(response)
            } catch (error) {
                console.error('Error fetching post:', error)
                navigate('/404') // Redirect to 404 if post not found
            }
        }

        fetchPost()
    }, [slug])


    return post ? (
        <Container>
            <PostForm post={post} />
        </Container>
    ) : null
}

export default EditPost