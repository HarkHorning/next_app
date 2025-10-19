
"use client"

import React, { FormEvent, useEffect, useState } from "react"
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useRouter } from "next/navigation";

const CreateVendorForm: React.FC = () => {

    const customerId: string = universalCustomerId;

    const router = useRouter();

    const standInVendor: VendorInterface = {
        id: -1,
        customer: {},
        shopName: "name",
        description: "string",
        email: "string",
        phone: "string",
        avatarURL: "/SingleCamera.jpg",
        published: false,
        created: new Date(),
        modified: new Date()
    }

    const [vendor, setVendor] = useState<VendorInterface>(standInVendor)


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setVendor({ ...vendor, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        const fetchItems = async () => {
            try {

                const cust: CustomersInterface = await userInfo(customerId)

                setVendor((vnd) => ({
                    ...vnd,
                    customer: cust,
                }))

                } catch (err: any) {
                console.log(err.message);
            }
        };
        fetchItems();
    }, []);

    const createAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        if (vendor.customer != null) {

            event.preventDefault();
            try {
                const response = await fetch(`http://localhost:8080/api/vendor/createvendor`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(vendor),
                });

                const data = await response.json();
                console.log('API Response:', data);
                alert('Success, ' + data.username);

                router.push(`/customer/vendor`)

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
            
            <form onSubmit={createAccount} className="grid gap-4" >
                
                <input 
                    id="shopName"
                    name="shopName"
                    value={vendor.shopName}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Shop name"/>

                <input 
                    id="description"
                    name="description"
                    value={vendor.description || ""}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Description"/>
                
                <input 
                    id="Email"
                    name="Email"
                    value={vendor.email}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Email"/>
                
                <input 
                    id="number"
                    name="number"
                    value={vendor.phone}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Phone number"/>

                
                {/* <input  
                    id="published"
                    name="published"
                    checked={vendor.published}
                    onChange={handleChange}
                    type="checkbox" 
                    placeholder="Published"/> */}
                
                <button 
                    type="submit" 
                    className="w-full border rounded-full py-0.5 my-1">Create</button>

            </form>
        
        </div>

    )
}

export default CreateVendorForm;