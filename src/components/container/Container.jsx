import React from 'react'

function Container({ children, className }) {
    return (
        <div className={`max-w-7xl w-[100vw]  mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </div>
    )
}

export default Container