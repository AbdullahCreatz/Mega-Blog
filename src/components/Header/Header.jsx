import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { Container, LogOutBtn } from '../index'
import authService from '../../../appwrite/auth'

function Header() {

    const userStatus = useSelector((state) => state.auth.status)
    // let navigate = useNavigate()
    const [email, setEmail] = useState('')

    useEffect(() => {

        try {

            authService.getCurrentUser()
                .then((user) => {
                    setEmail(user.email)
                })

        } catch (error) {

        }


    }, [])


    const navItems = [

        {
            name: 'Log In',
            slug: '/login',
            active: !userStatus
        },
        {
            name: 'Sign Up',
            slug: '/signup',
            active: !userStatus
        },
        {
            name: 'Add Post',
            slug: '/add-post',
            active: userStatus
        },
        {
            name: 'All Posts',
            slug: '/all-posts',
            active: userStatus
        }
    ]





    return (
        <header className='py-4 bg-gray-800 text-white'>
            <Container className=' flex justify-between items-center'>

                <div> {email} </div>

                <nav className='flex justify-end items-end'>
                    <ul className='flex gap-4  '>

                        {navItems.map((item) => (

                            item.active && (
                                <li key={item.name} className='flex justify-center items-center'>
                                    <Link to={item.slug} className='hover:underline'>
                                        {item.name}
                                    </Link>
                                </li>
                            )


                        ))}

                        {userStatus && <LogOutBtn />}


                    </ul>
                </nav>
            </Container>
        </header>

    )
}

export default Header