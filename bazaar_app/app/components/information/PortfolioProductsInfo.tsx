"use client"

import { baseURL } from "@/api/apiLib";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { useSearchParams } from "next/navigation";
import { FormEvent, MouseEventHandler, useEffect, useState } from "react";
import ProductCard from "../display/ProductCard";
import DefaultBTN from "../buttons/DefaultBTN";
import Link from "next/link";
import VendorProductCard from "../display/VendorProductCart";

const PortfolioProductsInfo: React.FC = () => {

    const base: string = baseURL;

    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const itemName = searchParams.get('itemName');

    const [products, setProducts] = useState<ProductInterface[]>();
    const [refreshEffect, setRefreshEffect] = useState<boolean>(false)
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
    }, [refreshEffect]);

    const createProduct = async (event: FormEvent<HTMLFormElement>) => {      
    }

    const deleteProduct = async (id: number | undefined) => {

        console.log("Test")

        try {
            const response = await fetch(`${base}/product/deleteproductbyid?id=${id}`)
            // , {method: 'DELETE',});

            if (!response.ok) {
                throw new Error('Failed to delete user');
            }

            console.log('User deleted successfully');

            refreshEffect ? setRefreshEffect(false) : setRefreshEffect(true)

        } catch (error) {
            console.error('Error deleting user:', error);
        }
    }

    return (
        <div className="w-full static m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            <h1 className="py-2 text-2xl">Products attached to {itemName}:</h1>

            <ul>
                {
                    products?.map((product) => (
                        <div key={product.id}>
                            <VendorProductCard key={product.id} id={product?.id} productURL={product?.productURL} productName={product?.productName} productPrice={product?.productPrice} />
                            <DefaultBTN clickedFun={() => deleteProduct(product.id)} btnText="Delete Product" />
                        </div>
                    ))
                }
            </ul>

            <Link href={{pathname: '/customer/vendor/productcreate', query: {
                    id: id,
                    itemName: itemName
                }}} >Create Product</Link>
        </div>
    )
}

export default PortfolioProductsInfo;