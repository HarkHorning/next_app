'use client'

import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { useEffect, useState } from "react";
import ReportListing from "../display/ReportListing";

const ReportInfo: React.FC = () => {

    // const { innerWidth : scrWidth } = window;
    const cols = 5;

    const [displayQuantity, setDisplayQuantity] = useState<number>(5 * 2 - 1);
    const [products, setProducts] = useState<ProductInterface[]>({})
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/vendor/salesreport?vendorid=1`);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data: ProductInterface[] = await response.json();

                console.log(data)
                setProducts(data);

            } catch (err: any) {
                console.log(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchItems();
    }, [displayQuantity]);

    if (loading) return <p>Loading items...</p>;

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col mt-6">

                <div className="w-full flex justify-end gap-1 mb-1">

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-gray-100">Report:</h1>

                </div>

                <ul className="p-4 ">
                    <ReportListing productName={"Product Name"} productRating={"Rating"} portfolio={"Portfolio"} productPrice={"Price"} amountSold={"Amount Sold"} />
                    {products.map((prop: ProductInterface) => (
                        <ReportListing productName={prop.productName} productRating={prop.productRating} portfolio={prop.portfolio?.portfolioName} productPrice={prop.productPrice} amountSold={prop.amountSold} />

                    ))}
                </ul>

            </div>
        </div>
    )
}


export default ReportInfo;