
"use client"

import React, { FormEvent, useEffect, useState } from "react"
import { baseURL, getPortfolioById, universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { useRouter, useSearchParams } from "next/navigation";
import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface";

const CreateProductForm: React.FC = () => {

    const customerId: string = universalCustomerId;

    const router = useRouter();
    const url: string = baseURL;
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const itemName = searchParams.get('itemName');

    const productTemp: ProductInterface = {
        productName: "",
        productPrice: 1,
        description: "",
        productRating: 4,
        productURL: "/SingleCamera.jpg",
    }

    const [product, setProduct] = useState<ProductInterface>(productTemp)


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleChangeTextArea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    useEffect(() => {

        const fetchItems = async () => {

            try {

                const portf: PortfolioInterface | undefined = await getPortfolioById(Number(id))

                console.log(portf?.portfolioName)

                if (portf !== undefined) {
                    setProduct((prod) => ({
                        ...prod,
                        portfolio: portf
                    }))
                }

                setProduct((prod) => ({
                    ...prod,
                    productURL: '/SingleCamera.jpg',
                    productRating: 4.2,
                    productPrice: 1.2
                }))

                } catch (err: any) {
                console.log(err.message);
            }
        };
        fetchItems();
    }, []);

    const createAccount = async (event: FormEvent<HTMLFormElement>) => {
        
        if (product.productName != null) {

            event.preventDefault();

            try {

                console.log(product)
                const response = await fetch(`${url}/portfolio/addproducttoportfolio`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(product),
                });

                const data = await response.json();
                // console.log('API Response:', data);
                alert('Success, ' + data.username);

                router.push("/customer/vendor")
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert("An error occured while creating your account.")
        }
    }

    return (

        <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            
            <h1 className="my-4 font-bold">Create Product</h1>

            <div className="mb-2">{product.portfolio?.portfolioName}</div>
            
            <form onSubmit={createAccount} className="grid gap-4" >
                
                <input 
                    id="productName"
                    name="productName"
                    value={product.productName || ''}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Product name"/>
                
                <textarea 
                    id="description"
                    name="description"
                    value={product.description || ''}
                    rows={4} 
                    cols={40}
                    onChange={handleChangeTextArea} 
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
                    value={product.productURL || '/SingleCamera.jpg'}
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