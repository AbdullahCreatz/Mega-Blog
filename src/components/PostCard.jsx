import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import postService from '../../appwrite/config'


function PostCard({ $id, title, featuredImage }) {

    const [url, setUrl] = useState(null)

    useEffect(() => {
        postService.getFileView(featuredImage)
            .then((img) => {
                setUrl(img)
            })
    }, [])




    return (
        <Link to={`/post/${$id}`}>
            <div className='bg-white  hover:bg-slate-800 shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow duration-200'>

                <div className='flex items-center justify-between mb-4'>

                    <img src={url} alt="" />


                </div>


                <h2 className='text-lg hover:text-white text-black font-semibold uppercase'>  {title} </h2>

            </div>
        </Link>
    )
}

export default PostCard