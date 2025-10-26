
"use client"

import React, { FormEvent, useEffect, useState } from "react"
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { baseURL, universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useRouter } from "next/navigation";

const CreateVendorForm: React.FC = () => {

    const customerId: string = universalCustomerId;
    const url: string = baseURL;

    const router = useRouter();

    const standInVendor: VendorInterface = {
        // id: ,
        customer: {},
        shopName: "",
        description: "",
        email: "",
        phone: "",
        avatarURL: "/SingleCamera.jpg",
        published: false,
    }

    const [vendor, setVendor] = useState<VendorInterface>(standInVendor)


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setVendor({ ...vendor, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        const fetchItems = async () => {
            try {

                const cust: CustomersInterface = await userInfo()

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
        
        if (vendor.customer != null || vendor.id != -1) {

            event.preventDefault();
            try {
                const response = await fetch(`${url}/vendor/createvendor`, {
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
                    id="email"
                    name="email"
                    value={vendor.email}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Email"/>
                
                <input 
                    id="phone"
                    name="phone"
                    value={vendor.phone}
                    onChange={handleChange}
                    type="tel" 
                    // pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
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