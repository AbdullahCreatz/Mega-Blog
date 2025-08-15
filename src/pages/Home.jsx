import React, { useEffect, useState } from 'react'
import { Container, PostCard } from '../components/index'
import postService from '../../appwrite/config'


function Home() {

    const [posts, setPosts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        postService.getPosts([])
            .then((post) => {
                setPosts(post.documents)

            }).catch((error) => {
                console.error('Error fetching posts:', error)
                setError('Failed to load posts')
            })
            .finally(() => {
                setLoading(false)
            })


    })

    if (posts.length === 0) {
        return (
            <div className='py-8 flex justify-center items-center'>
                <Container>
                    <h1 className='text-2xl font-bold'>No posts available</h1>
                </Container>
            </div>
        )
    } else {
        return (
            <div className='py-8 flex'>
                <Container>
                    {
                        posts.map((post) => {
                            return (
                                <div key={post.$id} className='flex flex-wrap'>
                                    <PostCard
                                        key={post.$id}
                                        $id={post.$id}
                                        title={post.title}
                                        featuredImage={post.featuredImage}
                                    />
                                </div>
                            )
                        })
                    }
                </Container>
            </div>
        )
    }
}

export default Home