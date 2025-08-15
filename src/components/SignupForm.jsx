import React from 'react'
import { useState } from 'react'
import authService from '../../appwrite/auth'
import { logIn } from '../store/authSlice'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Input, Button, Container, Logo } from '../components/index'


function SignupForm() {

    const [error, setError] = useState('')
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()

    const SignUp = async (data) => {
        setError('')

        try {

            const userData1 = await authService.signUp(data)
            if (userData1) {
                const userData2 = await authService.getCurrentUser()
                if (userData2) {
                    dispatch(logIn(userData2))
                    navigate('/')
                }


            }


        } catch (error) {
            setError(error)
        }
    }


    return (
        <div className=' flex justify-center'>
            <Container className='max-w-md mx-auto mt-10 p-6 bg-gray-800 rounded-lg shadow-lg'>
                <div className=''>
                    <div className='text-center mb-6'>
                        <Logo width="80px" />
                        <h2 className='text-2xl font-bold text-white  '>Sign Up</h2>
                    </div>


                    <h2 className="text-center text-2xl font-bold leading-tight mb-10">Sign up to create account</h2>

                    {error && <p className='text-red-500 text-center mb-4'>{error.message}</p>}





                    <form onSubmit={handleSubmit(SignUp)} className='space-y-4'>

                        <Input
                            label='Name'
                            placeholder='Enter Name'
                            type='text'

                            {...register('name', {
                                required: true
                            })}
                        >


                        </Input>

                        <Input
                            type='email'
                            label='Email'
                            placeholder='Enter Email'
                            {...register('email', {
                                required: true,
                                validate: {
                                    matchPattern: (value) => {
                                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                                        return emailPattern.test(value) || 'Invalid email format'
                                    }
                                }
                            })}

                        />

                        <Input
                            label='Password'
                            type='password'
                            placeholder='Enter Password'
                            {...register('password', {
                                required: true,
                                validate: {
                                    matchPattern: (value) => {
                                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(value) || 'Password must be at least 6 characters long'
                                    }
                                }
                            })}

                        >


                        </Input>


                        <Button
                            type="submit"
                            className='w-full cursor-pointer  bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200'>
                            Sign up
                        </Button>

                    </form>

                    <div className='mt-4 text-center'>
                        <Link to="/login" className='text-blue-400 hover:underline'>Already have an account? login</Link>
                    </div>




                </div>
            </Container>
        </div >
    )
}

export default SignupForm