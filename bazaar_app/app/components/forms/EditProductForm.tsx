"use client"

import React, { FormEvent, Suspense, useEffect, useState } from "react"
import { baseURL, getPortfolioById, getProduct, universalCustomerId, userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { useSearchParams } from "next/navigation";
import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface";

const EditProductForm: React.FC = () => {

    const searchParams = useSearchParams();
    const pId = searchParams.get('id');
    const url: string = baseURL;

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
                const response: ProductInterface | undefined = await getProduct(`${pId}`);

                if (response !== undefined) {
                    setProduct(response);
                }

            } catch (err: any) {
                console.log(err.message);
            }
        };
        fetchItems();
    }, []);

    const editProduct = async (event: FormEvent<HTMLFormElement>) => {
        
        if (product.productName != null) {

            event.preventDefault();

            try {

                console.log(product)
                const response = await fetch(`${url}/product/editproduct`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(product),
                });

                const data = await response.json();
                console.log('API Response:', data);
                alert('Success, ' + data.username);
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert("An error occured while creating your account.")
        }
    }

    return (

        // <Suspense fallback={<p>Loading page...</p>}>
            <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
                
                <h1 className="my-4 font-bold">Create Product</h1>

                <div>{product.portfolio?.portfolioName}</div>
                
                <form onSubmit={editProduct} className="grid gap-4" >
                    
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
                        value={product.description || 'A bag full of string and carrots which you can use to fascinate the small folk of your village.'}
                        rows={4} 
                        cols={40}
                        onChange={handleChangeTextArea} 
                        placeholder="Description"/>
                    
                    <input 
                        id="productPrice"
                        name="productPrice"
                        value={product.productPrice || 0}
                        onChange={handleChange}
                        type="text" 
                        placeholder="Product price"/>

                    
                    <input  
                        id="productURL"
                        name="productURL"
                        value={product.productURL || 'https://picsum.photos/id/1/200'}
                        onChange={handleChange}
                        type="text" 
                        placeholder="url"/>
                    
                    <button 
                        type="submit" 
                        className="w-full border rounded-full py-0.5 my-1">Create</button>

                </form>
            
            </div>
        // </Suspense>
    )
}

export default EditProductForm;