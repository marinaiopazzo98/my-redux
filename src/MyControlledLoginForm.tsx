import { useRef, useState } from "react"

export function MyControlledLoginForm(){
    const inputRef = useRef<HTMLInputElement>(null)
    const numberRef = useRef<number>(0)

    const[data, setData] = useState({
        username: "",
        password: ""
    })

    useEffect(() => {
        if(inputRef.current){
        inputRef.current.focus()
        }
    }, [])

    function handleLogin(event: React.FormEvent<HTMLInputElement>) {
        event.preventDefault()

        numberRef.current++

        console.log(data)
    }

    function handeInputChange(event: React.ChangeEvent<HTMLInputElement>){
        const name = event.target.name
        const value = event.target.value

        setData({
            ...data,
            [name]: value,
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Username</label>
                 <input ref={inputRef} name="username" value={data.username} onChange={handeInputChange}/>
             </div>

              <div>
                <label>Password</label>
                 <input name="password" value={data.username} onChange={handeInputChange}/>
             </div>

             <button disabled={!data.username.trim()}>Login</button>
            </form>
    )
}