import React from 'react'

function Button({
    type = 'button',
    children,
    className = '',
    bgColor = 'bg-blue-800',
    textColor = 'text-white',
    ...props

}) {
    return (
        <button className={`${textColor} ${bgColor}  ${className} `}
            {...props}
            type={type}
        >
            {children}
        </button>
    )
}

export default Button