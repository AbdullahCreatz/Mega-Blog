import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import postService from '../../appwrite/config'
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { set } from "react-hook-form";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const [url, setUrl] = useState(null)
    const [loadingImg, setLaodingImg] = useState(true)


    useEffect(() => {
        if (slug) {
            postService.getPost(slug).then((post) => {
                if (post) {
                    setPost(post);

                    postService.getFileView(post.featuredImage)
                        .then((Url) => {
                            setUrl(Url)
                        })

                    setLaodingImg(false)
                }
                else navigate("/");
            });




        } else navigate("/");



    }, [slug, navigate]);






    const isAuthor = post && userData ? post.userId === userData.$id : false;



    const deletePost = () => {
        postService.deletePost(post.$id)
            .then((status) => {

                if (status) {
                    postService.deleteFile(post.featuredImage);
                    navigate("/all-posts");
                }
            });
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    {loadingImg ? (

                        <div className="animate-pulse w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center"> Loading </div>
                    )
                        :
                        (
                            <img
                                src={url}
                                alt={post.title}
                                className="rounded-xl"
                            />
                        )}


                    {isAuthor && (
                        <div className="absolute right-6 top-6">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500  px-10 py-2 rounded-xl hover:cursor-pointer shadow" className="mr-3">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500 px-10 py-2 rounded-xl hover:cursor-pointer  shadow" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <div className="browser-css border-2 rounded-lg p-4 bg-gray-100 text-gray-800 prose prose-lg max-w-none  ">
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    ) : null;
}