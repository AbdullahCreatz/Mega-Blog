import React from 'react'
import { useForm, Controller } from "react-hook-form"
import { Editor } from '@tinymce/tinymce-react'

function RTE({ label, name, control, defaultValue = '' }) {



    return (

        <Controller
            defaultValue={defaultValue}
            control={control}
            name={name || 'content'}
            label={label}

            render={({ field: { onChange, value } }) => (
                <Editor
                    apiKey='t926ptqep99akju402es5fm6j2w15fzt723zstmioa8bxnx2'
                    onEditorChange={onChange}
                    value={value}
                    init={{
                        height: 500,
                        menubar: true,
                        plugins: [
                            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                            'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                            'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
                        ],
                        toolbar: 'undo redo | blocks | ' +
                            'bold italic forecolor | alignleft aligncenter ' +
                            'alignright alignjustify | bullist numlist outdent indent | ' +
                            'removeformat | help',
                        content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                    }}
                />


            )}
        />
    )
}

export default RTE