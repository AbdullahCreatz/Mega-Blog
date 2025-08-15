import React from 'react'
import { forwardRef } from 'react'

function Input({
    type = 'input',
    className = '',
    label,
    children,
    id,
    ...props

},
    ref
) {

    // const id = useId()

    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <input
                type={type || 'text'}
                id={id}
                ref={ref}
                className={`border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
                {...props}
            />
        </div>
    )
}

export default forwardRef(Input)