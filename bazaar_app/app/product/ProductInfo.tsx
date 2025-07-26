"use client"

import React, {useEffect, useState} from "react"

import { useRouter, useSearchParams } from "next/navigation";

import { ProductInterface } from "../types/productInterface";
import { CartInterface } from "../types/cartInterface";
import { universalCustomerId, userCart, userInfo } from "@/api/apiLib";

const ProductInfo: React.FC = () => {


    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    const [product, setProduct] = useState<ProductInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    

    
    useEffect(() => {
        const fetchItems = async () => {
          try {

              const response = await fetch(`http://localhost:8080/api/product/getbyid?id=${id}`);

              if (!response.ok) {
                  throw new Error(`HTTP error! status: ${response.status}`);
              }
              const data: ProductInterface = await response.json();
              setProduct(data);

          } catch (err: any) {
              setError(err.message);
          } finally {
              setLoading(false);
          }
        };
        fetchItems();
    }, []);

    

    async function addToCart(this: any, prId: string | null) {

        const uniCustId: string = universalCustomerId;
        let productId: string = "1";
        if (prId) {productId = prId}

        try {
            const response = await fetch(`http://localhost:8080/api/cart/additem?ca_id=${uniCustId}&pr_id=${productId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error('Error adding to cart:', error);
        }

    }


  
    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;


    return (
        <div className="w-full flex-col justify-items-center mt-8">
            

            <div className="w-max py-8 flex gap-4">
                
                <div className="flex flex-col gap-2">

                    <img 
                    src={"https://picsum.photos/200/300?grayscale"} 
                    alt="  Avatar"
                    className="w-72 h-72 bg-amber-200" />

                    <div className="grid grid-cols-5 gap-1 w-full h-12">

                        <div className="h-full w-full border"></div>
                        <div className="h-full w-full border"></div>
                        <div className="h-full w-full border"></div>
                        <div className="h-full w-full border"></div>

                    </div>

                </div>

                <div className="flex-col">

                    <h1 className="py-2 text-2xl">{product?.productName}</h1>

                    <p className="py-2">{product?.productRating}/5 stars</p>

                    <p className="py-2">{product?.description}</p>

                    <div className="flex gap-2">

                        <p className="py-2">${product?.productPrice}</p>

                        <button 
                            onClick={() => addToCart(product?.id)}
                            className="border rounded-md px-2 py-0.5">
                                Add to cart</button>

                        <button className="border rounded-md px-2 py-0.5">Buy now</button>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default ProductInfo;