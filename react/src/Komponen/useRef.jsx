import React from 'react';
import { useRef,  useState } from "react";

export default function UseRef() {
    /*
    const inputRef = useRef(null)
    //current = 
    useEffect(() => {
        inputRef.current.focus()
    },[])
    //! current itu adalah untuk mengakses nilai yg ada di dalam (useRef nilai nya "null")

    return(
        <div className="bg-blue-300 p-3">
        <p>hallo</p>
        <input className="bg-amber-400 rounded-lg p-2" type="text" ref={inputRef} placeholder='ketik di sini' />

        </div>
    )
        **/

    return (
        <div>
            <p>hallo</p>
        </div>
    )
}
