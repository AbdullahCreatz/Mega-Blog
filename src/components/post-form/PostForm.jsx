import React, { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import postService from '../../../appwrite/config'
import { Input, Button, RTE } from '../../components/index'
import { useForm } from 'react-hook-form'
import { useId } from 'react'


function PostForm({ post }) {
    const [url, setUrl] = useState('')
    const { register, handleSubmit, watch, setValue, getValues, control, reset } = useForm({
        defaultValues: {
            title: '',
            slug: '',
            content: '',
            status: ''
        }
    })

    useEffect(() => {
        if (post) {
            reset({
                title: post.title,
                slug: post.$id,
                content: post.content,
                status: post.status
            });
        }


        postService.getFileView(post?.featuredImage)
            .then((Url) => {
                setUrl(Url)
            })
    }, [post, reset]);

    const userData = useSelector(state => state.auth.userData)
    const navigate = useNavigate()
    const id = useId()
    const slugTransform = useCallback((value) => {

        if (value && typeof value === 'string')
            return value
                .trim()
                .toLowerCase()
                .replace(/ +/g, '-')

        return ''



    }, [])


    useEffect(() => {

        const subscription = watch((value, { name }) => {
            if (name == 'title') {
                setValue('slug', slugTransform(value.title), { shouldValidate: true })
            }
        })

        return () => subscription.unsubscribe()


    }, [watch, slugTransform, setValue])


    const submit = async (data) => {


        if (post) {

            //Create file by the function of uploadfile in auth and then delete the the current file once new one is created 


            const file = data.image[0] ? await postService.uploadFile(data.image[0]) : undefined

            if (file) {
                await postService.deleteFile(post.featuredImage)
            }

            const dbPost = await postService.updatePosts(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined
            })

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`)
            }


        } else {

            //Uploading file then creating post 

            const file = await postService.uploadFile(data.image[0])

            if (file) {


                const fileId = file.$id
                data.featuredImage = fileId


                const dbPost = await postService.createPosts({
                    ...data,
                    userId: userData.$id
                })

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`)
                }

                navigate('/all-posts')
            }



        }

    }


    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    id={id}
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            // so basically here whe have to get it in a hook then place that hook here which is basically useState
                            src={url}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <select
                    className=" mb-4 bg-gray-800 rounded-xs p-2 cursor-pointer text-white"
                    {...register("status", { required: true })}
                    defaultValue=''
                >
                    <option value="" disabled> Choose </option>
                    <option value="active" className="bg-gray-800 text-white" >Active</option>
                    <option value="inactive" className="bg-gray-800 text-white">Inactive</option>
                </select>
                <Button type="submit" bgColor={post ? "bg-green-500" : 'bg-blue-900'} className="w-full h-1/12 hover:cursor-pointer hover:bg-blue-950" >
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form >
    )
}

export default PostForm