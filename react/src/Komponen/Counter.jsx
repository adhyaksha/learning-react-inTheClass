import { useState } from 'react';

 function Counter({initialValue}) {
    const [count,setCount] = useState(initialValue)
    return(
        <div>
            <h1>jumlah klik : {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                pencet aku
            </button>
        </div>
    )
 }

 export default Counter