import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import postService from '../../appwrite/config'

function AllPost() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await postService.getPosts()
                setPosts(response.documents)
            } catch (error) {
                console.error('Error fetching posts:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <p className="text-gray-500 text-lg animate-pulse">Loading posts...</p>
            </div>
        )
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="flex justify-center items-center py-20">
                <p className="text-gray-400 text-lg">No posts available yet 🚀</p>
            </div>
        )
    }

    return (
        <div className="py-10">
            <Container>
                <h2 className="text-2xl font-bold mb-8">Latest Posts</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPost
