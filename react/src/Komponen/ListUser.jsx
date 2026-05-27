import { useEffect, useState } from "react";


export default function ListUser() {
    // https://jsonplaceholder.typicode.com/user

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState ([true])
    const [eror, setEror] = useState ("")

    useEffect(()=> {
        async function fetchUser () {
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/users")

                if(!response.ok){
                    throw new eror("gagal mengambil data")
                }

                const data = await response.json();
                setUsers(data)
                console.log(setUsers)
            }catch (err){
                setEror (err.massage)
            }finally{
                setLoading(false)
            }
        }
        fetchUser()
    },[])

    if(loading){
        return <p>loading....</p>
    }

    if(eror){
        return <p>{eror}</p>
    }
        

    return(
        <div>
            <h1>Daftar User :</h1>
            {
                users.map((user) => (
                    <div key={user.id}>
                        <h2>{user.name}</h2>
                        <h4>{user.address.city}</h4>
                        <h4 >{user.address.zipcode}</h4>

                    </div>
                ))
            }
        </div>
    )
}

//! belajar tentang hook state
