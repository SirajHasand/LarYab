 import React from 'react'
 
 function Button({children, onClick, type}) {
   return (
     <button onClick={onClick}
     className="bg-blue-500 text-white px-4 py-1.5 rounded-md hover:bg-blue-600 transition shadow-sm text-sm"
     >
      {children}
     </button>
   )
 }
 
 export default Button
 