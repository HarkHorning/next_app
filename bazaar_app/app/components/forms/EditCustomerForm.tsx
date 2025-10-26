
"use client"

import React, { FormEvent, useEffect, useState } from "react"
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useRouter } from "next/navigation";

const EditCustomerForm: React.FC = () => {

    const customerId: string = universalCustomerId;

    const router = useRouter();

    const [password, setPassword] = useState("")

    const [customer, setCustomer] = useState<CustomersInterface>({})


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomer({ ...customer, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        const fetchItems = async () => {
            try {

                if (customerId === "undefined") {
                    router.push('/customer/login');
                }

                const customer: CustomersInterface = await userInfo()

                setCustomer(customer)

                } catch (err: any) {
                console.log(err.message);
            }
        };
        fetchItems();
    }, []);

    const editAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        if (customer != null) {

            event.preventDefault();
            try {
                const response = await fetch(`http://localhost:8080/api/customer/editcustomer?pwd=${password}`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(customer),
                });

                const data = await response.json();
                console.log('API Response:', data);
                alert('Success, ' + data.username);

                router.push(`/customer`)

            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert("An error occured while creating your account.")
        }
    }

    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            
            <h1 className="my-4 font-bold">Become a Vendor</h1>
            
            <form onSubmit={editAccount} className="grid gap-4" >
                
                 <input 
                    id="username"
                    name="username"
                    value={customer.username || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Username"/>

                <input 
                    id="password"
                    name="password"
                    value={password || ""}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password" 
                    placeholder="Password"/>
                
                <input 
                    id="firstName"
                    name="firstName"
                    value={customer.firstName || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="First name"/>
                
                <input 
                    id="lastName"
                    name="lastName"
                    value={customer.lastName || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Last name"/>
                
                <input 
                    id="phone"
                    name="phone"
                    value={customer.phone || 1234567890}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Phone number"/>
                
                <input  
                    id="address"
                    name="address"
                    value={customer.address || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Address"/>
                
                <button 
                    type="submit" 
                    className="w-full border rounded-full py-0.5 my-1">Create</button>

            </form>
        
        </div>

    )
}

export default EditCustomerForm;