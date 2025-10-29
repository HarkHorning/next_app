
"use client"

import React, { FormEvent, useState } from "react"
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useRouter } from "next/navigation";
import { baseURL } from "@/api/apiLib";
// import { encryptPWD } from "@/app/api/Encryption";

const SignupForm: React.FC = () => {

    const router = useRouter()

    const [customer, setCustomer] = useState<CustomersInterface>({})

    const [password, setPassword] = useState("")
    const url: string = baseURL;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomer({ ...customer, [e.target.name]: e.target.value });
    };


    const signin = async (event: FormEvent<HTMLFormElement>) => {
        
        if (customer.username != null && password != null) {

            event.preventDefault();
            try {

                // const pwd: string = "password";
                // const encryptedPWD = encryptPWD(pwd)


                const response = await fetch(`${url}/customer/signup?pwd=${password}`, {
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
            alert("Must enter a username and password")
        }
    }


    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            
            <h1 className="my-4 font-bold">Sign up</h1>
            
            <form onSubmit={signin} className="grid gap-4" >
                
                <input 
                    required
                    minLength={8}
                    id="username"
                    name="username"
                    value={customer.username}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Username"/>

                <input 
                    required={true}
                    minLength={12}
                    maxLength={20}
                    // pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,12}$"
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}"
                    title="Must contain at least one number, one uppercase and lowercase letter, one special character, and at least 12 or more characters and no more than 20."
                    type="password" 
                    placeholder="Password"/>
                
                <input 
                    required
                    id="firstName"
                    name="firstName"
                    value={customer.firstName || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="First name"/>
                
                <input 
                    required
                    id="lastName"
                    name="lastName"
                    value={customer.lastName || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Last name"/>
                
                <input 
                    required
                    id="phone"
                    name="phone"
                    value={customer.phone || ""}
                    onChange={handleChange}
                    type="tel"
                    pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                    title="Use the pattern: 123-456-7890"
                    placeholder="Phone numer"/>
                
                <input  
                    required
                    id="address"
                    name="address"
                    minLength={5} 
                    maxLength={100}
                    pattern="[A-Za-z0-9\s,.-]+"
                    value={customer.address || ""}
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