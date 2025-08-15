import React, { use } from 'react'
import { useId } from 'react'
import { forwardRef } from 'react'

function Select({
    label,
    options = [],
    className = '',

}, ref

) {


    const id = useId()

    return (
        <div>

            {
                label && <label htmlFor={id}>   </label>
            }

            <select
                className={`${className} px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full`}
                id={id}
                ref={ref}
            >

                {
                    options?.map((option) => (

                        <option value={option} key={option}>
                            {option}
                        </option>

                    ))
                }


            </select>


        </div>
    )
}

export default forwardRef(Select)