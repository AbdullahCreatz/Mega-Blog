import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function AuthLayout({ children }) {



    const { status } = useSelector((state) => state.auth);
    const navigate = useNavigate()

    useEffect(() => {

        if (status === true) {

            console.log("Maze kro")

        } else if (status === false) {

            navigate('/login')

        }


    }, [status])



    return (
        <div>

            {children}


        </div>
    )
}

export default AuthLayout