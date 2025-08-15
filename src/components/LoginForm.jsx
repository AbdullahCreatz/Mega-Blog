import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate } from 'react-router-dom'
import { Container, Logo, Input, Button } from './index'
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import authService from '../../appwrite/auth'
import { logIn, logOut } from '../store/authSlice'
import { useNavigate } from 'react-router-dom'

function LoginForm() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState('')

    const login = async (data) => {
        setError('')
        try {
            const session = await authService.login(data)

            if (session) {
                const userData = await authService.getCurrentUser()

                if (userData) {

                    console.log("done")
                    console.log(userData)
                    console.log(session)

                    dispatch(logIn(userData))
                    navigate('/')
                }

            }

        } catch (error) {
            setError(error.message || 'Login failed. Please try again.')
        }

    }

    return (
        <div className=''>

            <div>
                <Container className='max-w-md mx-auto mt-10 p-6 bg-gray-800 rounded-lg shadow-lg'>
                    <div className='text-center mb-6'>
                        <Logo width="80px" />
                        <h2 className='text-2xl font-bold text-white'>Login</h2>
                    </div>

                    {error && <p className='text-red-500 text-center mb-4'>{error}</p>}

                    <form action="" onSubmit={handleSubmit(login)} className='  space-y-4'>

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
                            type='password'
                            label='Password '
                            placeholder='Enter the password'
                            {...register('password', {
                                required: true,
                                validate: {
                                    matchPattern: (value) => {
                                        return value.length >= 6 || 'Password must be at least 6 characters long'
                                    }
                                }
                            })}
                        />

                        <Button type="submit" className='w-full cursor-pointer  bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200'>
                            Login
                        </Button>
                    </form>

                    <div className='mt-4 text-center'>
                        <Link to="/signup" className='text-blue-400 hover:underline'>Don't have an account? Sign Up</Link>
                    </div>
                </Container>
            </div>

        </div>
    )
}

export default LoginForm