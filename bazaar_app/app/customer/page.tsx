"use client"

import React, { useEffect, useState } from "react"
import NavBar from "../components/NavBar"
import SubNavBar from "../components/SubNavBar"
import Footer from "../components/Footer"
import { CustomersInterface } from "../types/customerInterface"
import UserInfo from "./UserInfo"

const Customer: React.FC = () => {

    const temp: CustomersInterface = {username: "", firstName: ""};

    const [customer, setCustomer] = useState<CustomersInterface>(temp);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCustomer = async() => {
            try {
                const res = await fetch('http://localhost:8080/api/customer/self?id=1');

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`)
                }
                const resData: CustomersInterface = await res.json();
                setCustomer(resData)
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCustomer();
    }, []);

    console.log(customer);

    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="font-sans flex-col items-center justify-items-center min-h-screen p-4 sm:p-6">
            <main className="w-full flex-col justify-items-center">
                
                <NavBar />

                <div className="w-11/12">
                
                    <UserInfo customer={customer}/>
                
                </div>

                <Footer />

            </main>
        </div>
    )
}

export default Customer