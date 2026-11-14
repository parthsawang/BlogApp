
import React, { useId, forwardRef } from 'react';
/* ForwardRef := Parent se child component tak ref forward karta hai*/

const Input = forwardRef(function Input({ // ForwardRef recieves two thing Ref and Props
    label,
    type = 'text',
    className = "",
    ...props
}, ref) {

    const id = useId();

    return (
        <div className="w-full">
            // Conditional rendering
            {label && (
                <label
                    htmlFor={id}
                    className="inline-block mb-1 pl-1"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                type={type}
                ref={ref} // Parent can now access the input DOM element
                {...props}
                className={`
                    px-3 py-2 rounded-lg bg-white text-black
                    outline-none focus:bg-gray-50 duration-200
                    border border-gray-200 w-full ${className}
                `}
            />
        </div>
    ); 
});

export default Input;
