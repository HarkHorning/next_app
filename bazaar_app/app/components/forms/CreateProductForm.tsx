
"use client"

import React, { FormEvent, useEffect, useState } from "react"
import { universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";

const CreateProductForm: React.FC = () => {

    const customerId: string = universalCustomerId;

    const [product, setProduct] = useState<ProductInterface>({})


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        const fetchItems = async () => {
            try {

                // const cust: CustomersInterface = await userInfo(customerId)

                // setVendor((vnd) => ({
                //     ...vnd,
                //     customer: cust,
                // }))

                } catch (err: any) {
                console.log(err.message);
            }
        };
        fetchItems();
    }, []);

    const createAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        // if (vendor.customer != null) {

        //     event.preventDefault();
        //     try {
        //         const response = await fetch(`http://localhost:8080/api/vendor/createvendor`, {
        //             method: 'POST',
        //             headers: {
        //             'Content-Type': 'application/json',
        //             },
        //             body: JSON.stringify(vendor),
        //         });

        //         const data = await response.json();
        //         console.log('API Response:', data);
        //         alert('Success, ' + data.username);
        //     } catch (error) {
        //         console.error('Error submitting form:', error);
        //     }
        // } else {
        //     alert("An error occured while creating your account.")
        // }
    }

    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            
            <h1 className="my-4 font-bold">Create Product</h1>
            
            <form onSubmit={createAccount} className="grid gap-4" >
                
                <input 
                    id="productName"
                    name="productName"
                    value={product.productName}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Product name"/>
                
                <textarea 
                    id="description"
                    name="description"
                    value={product.description}
                    // rows="5" 
                    // cols="40"
                    // onChange={handleChange} 
                    placeholder="Description"/>
                
                <input 
                    id="productPrice"
                    name="productPrice"
                    value={product.productPrice}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Product price"/>

                
                <input  
                    id="productURL"
                    name="productURL"
                    value={product.productURL}
                    onChange={handleChange}
                    type="text" 
                    placeholder="url"/>
                
                <button 
                    type="submit" 
                    className="w-full border rounded-full py-0.5 my-1">Create</button>

            </form>
        
        </div>

    )
}

export default CreateProductForm;