
"use client"

import React, { FormEvent, useState } from "react"
import { CustomersInterface } from "@/app/types/customerInterface";

const LoginForm: React.FC = () => {

    const [customer, setCustomer] = useState<CustomersInterface>({})

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        null
    };

    const createAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        
        alert("Temporary")

    }


    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            <h1 className="my-4 font-bold">Login</h1>
            <form onSubmit={createAccount} className="grid gap-4" >
                <input 
                id="username"
                name="username"
                value={customer.username}
                onChange={handleChange}
                type="text" 
                placeholder="Username"/>
                <input  
                id="Password"
                name="Password"
                onChange={handleChange}
                type="text" 
                placeholder="Password"/>
                <button 
                type="submit" 
                className="w-full border rounded-full py-0.5 my-1">Create</button>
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