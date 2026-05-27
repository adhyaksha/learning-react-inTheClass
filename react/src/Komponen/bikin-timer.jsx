import React from 'react';
import { useRef, useState } from 'react';


export default function BikinTimer() {
    const[timer, setTimer] = useState(0)
    const interfalRef = useRef(null)
    
    const mulai = () => {
        if(interfalRef.current) return

        interfalRef.current = setInterval(() => {
            setTimer((prev) => prev + 1)
        },100)
    }


    const stop = () => {
        clearInterval(interfalRef.current)
        interfalRef.current = null
    }

    return(
        <div>
            <h1>{timer}</h1>
            <button onClick={mulai}>start</button>
            <button onClick={stop}>pause</button>
            <button>reset</button>
        </div>
    )
}