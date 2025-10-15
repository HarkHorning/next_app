
"use client"

import { useRouter } from "next/navigation"
import React, { FormEvent, useState } from "react"
// import { CustomersInterface } from "@/app/types/customerInterface";

const LoginForm: React.FC = () => {

    const router = useRouter()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("");

    // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setCustomer({ ...customer, [e.target.name]: e.target.value });
    // };

    const checkAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        
        if (username != null && password != null) {

            event.preventDefault();
            try {
                const response = await fetch(`http://localhost:8080/api/customer/signin?pwd=${password}&username=${username}`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    }
                });

                const data = await response.text();
                console.log('API Response:', data);
                alert(data)

                router.push(`/`)

            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert(`Must enter username: ${username} and password: ${password}`)
        }
    }


    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            <h1 className="my-4 font-bold">Login</h1>
            <form onSubmit={checkAccount} className="grid gap-4" >
                
                <input 
                    id="username"
                    name="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text" 
                    placeholder="Username"/>
                
                <input  
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="text" 
                    placeholder="Password"/>
                
                <button 
                    type="submit" 
                    className="w-full border rounded-full py-0.5 my-1">Signin</button>
                
                <div className="flex gap-1">
                    <p className="text-sm">Don't have an account? </p> 
                    <a 
                        className="text-sm underline text-blue-700"
                        href="/customer/signup">
                            Create account.</a>
                </div>

            </form>
        
        </div>

    )
}

export default LoginForm;