'use client'

import { baseURL } from "@/api/apiLib"
import { getSession, setAuthCookies } from "@/app/api/Cookies"
import { setCookie } from "@/app/api/ExportFunctions"
import { cartCustomContext, signinCustomContext } from "@/app/context/Context"
import { passFunctionInter } from "@/app/types/functionalInter/ServerFunctionInterface"
import { redirect, useRouter } from "next/navigation"
import React, { FormEvent, useActionState, useEffect, useState } from "react"

const LoginForm: React.FC = () => {

    const router = useRouter();
    const url: string = baseURL;

    const {signinInfo, setSigninInfo} = signinCustomContext();
    const {setCartUpdate} = cartCustomContext();

    // console.log(signinInfo)

    useEffect(() => {
            const fetchItems = async () => {
              try {
                // const session = await formAction();
                    const session = await getSession()
                    console.log(signinInfo)
                } catch (err: any) {
            //   setError(err.message);
            } finally {
                //   setLoading(false);
            }
        };
        fetchItems();
    }, []);

    const [username, setUsername] = useState<string>("");
    let [password, setPassword] = useState<string>("");

    const checkAccount = async (event: FormEvent<HTMLFormElement>) => {

        // "use server"

        event.preventDefault();

        // function assertIsNumber(value: unknown): asserts value is number {
        //     if (typeof value !== "number") {
        //         throw new Error("Invalid login.");
        //     }
        // }
        
        if (username != null && password != null) {

            try {
                const response = await fetch(`${url}/customer/signin?pwd=${password}&username=${username}`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    }
                });

                const data = await response.text();

                if (data !== "Username or password is empty" 
                    && data !== "No match found for username or password") {

                    console.log('API Response:', "Successful signin", data);

                    setSigninInfo(Number(data))

                    await setCookie(Number(data), username, password)

                    setCartUpdate(previous => !previous)

                    router.push('/')

                } else {
                    alert("Your password or username is incorrect.")
                }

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
        
            {/* <pre>{JSON.stringify(session, null, 2)}</pre> */}
            
        </div>

    )
}

export default LoginForm;