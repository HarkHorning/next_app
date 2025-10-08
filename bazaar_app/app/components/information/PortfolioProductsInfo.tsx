"use client"

import { baseURL } from "@/api/apiLib";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import ProductCard from "../display/ProductCard";
import DefaultBTN from "../buttons/DefaultBTN";
import Link from "next/link";

const PortfolioProductsInfo: React.FC = () => {

    const base: string = baseURL;

    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const itemName = searchParams.get('itemName');

    const [products, setProducts] = useState<ProductInterface[]>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    

    useEffect(() => {
    
        const fetchItems = async () => {
    
            try {
    
                const response = await fetch(`${base}/portfolio/getproductsbyportfolio?id=${id}`)

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: ProductInterface[] = await response.json();
                setProducts(data);
    
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
            };
        fetchItems();
    }, []);

    const createProduct = async (event: FormEvent<HTMLFormElement>) => {
             
    }

    return (
        <div className="w-max static m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            <h1 className="py-2 text-2xl">Products attached to {itemName}:</h1>

            <ul>
                {
                    products?.map((product) => (
                        <ProductCard key={product.id} id={product?.id} productURL={product?.productURL} productName={product?.productName} productPrice={product?.productPrice} />
                    ))
                }
            </ul>

            <Link href="/customer/vendor/productcreate" >Create Product</Link>
        </div>
    )
}

export default PortfolioProductsInfo;