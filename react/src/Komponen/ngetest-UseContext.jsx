import { createContext } from "react";
import UserContext from "../Context/UseContext";

export default function Ngetest() {
    const user = createContext(UserContext)
    return (
        <div className="bg-slate-500 ">
            <p>hallo {user}</p>
            
        </div>
    )
}