
"use client"

import React, { FormEvent, useState } from "react"
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useRouter } from "next/navigation";

const SignupForm: React.FC = () => {

    const router = useRouter()

    const [customer, setCustomer] = useState<CustomersInterface>({})

    const [password, setPassword] = useState("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomer({ ...customer, [e.target.name]: e.target.value });
    };

    // const handlePChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setPassword(password);
    // };

    const createAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        if (customer.username != null) {

            event.preventDefault();
            try {
                const response = await fetch(`http://localhost:8080/api/customer/signup?pwd=${password}`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(customer),
                });

                const data = await response.json();
                console.log('API Response:', data);
                alert('Success, ' + data.username);
                router.push("/customer/login")
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert("Must enter username and password")
        }
    }


    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            
            <h1 className="my-4 font-bold">Sign up</h1>
            
            <form onSubmit={createAccount} className="grid gap-4" >
                
                <input 
                    id="username"
                    name="username"
                    value={customer.username}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Username"/>

                <input 
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password" 
                    placeholder="Password"/>
                
                <input 
                    id="firstName"
                    name="firstName"
                    value={customer.firstName}
                    onChange={handleChange}
                    type="text" 
                    placeholder="First name"/>
                
                <input 
                    id="lastName"
                    name="lastName"
                    value={customer.lastName}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Last name"/>
                
                <input 
                    id="phone"
                    name="phone"
                    value={customer.phone}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Phone number"/>
                
                <input  
                    id="address"
                    name="address"
                    value={customer.address}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Address"/>
                
                <button 
                    type="submit" 
                    className="w-full border rounded-full py-0.5 my-1">Create</button>
                
                <div className="flex gap-1">
                    
                    <p className="text-sm">Already have an account? </p> 
                    
                    <a 
                        className="text-sm underline text-blue-700"
                        href="/customer/login">
                            Login.</a>
                </div>

            </form>
        
        </div>

    )
}

export default SignupForm;