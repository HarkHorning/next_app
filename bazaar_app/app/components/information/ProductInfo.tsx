"use client"

import React, {useEffect, useState} from "react"

import { useRouter, useSearchParams } from "next/navigation";


// import { CartInterface } from "../types/modelInter/cartInterface";
import { baseURL, universalCustomerId, userCart, userInfo } from "@/api/apiLib";
import addToCart from "../buttons/AddToCart";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import AddToCart from "../buttons/AddToCart";
import BasicImg from "../display/BasicImg";

const ProductInfo: React.FC = () => {


    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    const [product, setProduct] = useState<ProductInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const url: string = baseURL;
    
    
    useEffect(() => {
        const fetchItems = async () => {
          try {

              const response = await fetch(`${url}/product/getbyid?id=${id}`);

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


  
    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;


    return (
        <div className="w-full flex-col justify-items-center mt-8">
            

            <div className="w-11/12 py-8 flex gap-4">
                
                <div className="flex flex-col gap-2">

                    <BasicImg url={`${product?.productURL}`} 
                    style="object-cover w-full bg-white rounded-t-md" 
                    wid={200} hei={200} alt=""  />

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

                    <p className="py-2 max-w-3/4">{product?.description}</p>

                    <div className="flex gap-2">

                        <p className="py-2">${product?.productPrice}</p>

                        <AddToCart data={String(product?.id)}/>

                        {/* <button className="rounded-md px-2 py-0.5 bg-green-700 hover:bg-green-800 text-white font-semibold">Buy now</button> */}

                    </div>

                </div>

            </div>
        </div>
    )
}

export default ProductInfo;