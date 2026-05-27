import react from 'react';

import { useState } from 'react';

function Greeting2 (props){
    const [count, setCount] = useState(0)
    return(
        <div class="bg-cyan-700">
            <h1>saya adalah hacker di sini, {props.name}</h1>

            <p>Count: {count}</p>

            <button class= "bg-blue-700" onClick={
                () => setCount(count + 1)
                }>klik saya</button>

            <button class="bg-red-500 mx-5" onClick={() => setCount(count - 1)}>hapus</button>
            <button class="bg-green-500" onClick={() => setCount(0)}>reset</button>
        </div>
    )
}



export default Greeting2