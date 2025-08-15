import React from 'react'
import authService from '../../../appwrite/auth'
import AuthSlice from '../../store/authSlice'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logOut } from '../../store/authSlice'

function LogOutBtn() {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const userStatus = useSelector((state) => state.auth.status)
    const logoutHandler = () => {
        authService.logOut()
            .then(() => (
                dispatch(logOut())
            ))
            .finally(() => {
                navigate('/login')
            })
    }



    return (
        <div
            className='bg-red-600 hover:cursor-pointer hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition duration-200'
            onClick={logoutHandler}
        >

            LogOut

        </div>
    )
}

export default LogOutBtn