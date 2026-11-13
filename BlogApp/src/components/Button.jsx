import React from 'react'

function Button({
    children,  /* basically a text*/
    type = 'button',
    bgColor = 'bg-blue-600',
    textColor = 'bg-white',
    className = '',   /* always empty in production changes acc to user*/
    ...props /** all additional properties now spread out nd included */
}) {
    
  return (
    <>
    <button className = {`px-4 py-2 rounded-lg ${bgColor} $(textColor) ${className} {...props}`}
    >{children}</button>
    </>
  )
}

export default Button