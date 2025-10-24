'use client'

import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { FormEvent, useEffect, useState } from "react";
import ReportListing from "../display/ReportListing";
import { baseURL } from "@/api/apiLib";

const ReportInfo: React.FC = () => {

    // const { innerWidth : scrWidth } = window;
    const cols = 5;

    const tempProduct: ProductInterface = {
        productPrice: 1
    }

    const [displayQuantity, setDisplayQuantity] = useState<number>(5 * 2 - 1);
    const [products, setProducts] = useState<ProductInterface[]>([tempProduct])
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedValue, setSelectedValue] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [title, setTitle] = useState<string>("General Report")

    const url: string = baseURL;

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch(`${url}/vendor/salesreport?vendorid=1`);
                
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


    const newReport = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (selectedValue === "ascending_date") {
            const sortedItems = [...products].sort((a, b) =>{
                if (a.created && b.created) {
                    let ae = new Date(a.created)
                    let be = new Date(b.created)
                    return Number(be.getTime()) - Number(ae.getTime());
                }
                    else if (a.created) {
                    alert("nope")

                    return -1;
                } else if (b.created) {
                    alert("almost")

                    return 1;
                } else {
                    alert("final")
                    return 0; 
                }
            }); console.log(sortedItems)
            setTitle("Report By Product Creation Date: Ascending")
            setProducts(sortedItems);
        } else if (selectedValue === "descending_date") {
            const sortedItems = [...products].sort((a, b) =>{
                if (a.created && b.created) {
                    let ae = new Date(a.created)
                    let be = new Date(b.created)
                    return Number(ae.getTime()) - Number(be.getTime());
                }
                    else if (a.created) {
                    alert("nope")

                    return -1;
                } else if (b.created) {
                    alert("almost")

                    return 1;
                } else {
                    alert("final")
                    return 0; 
                }
            }); console.log(sortedItems)
            setTitle("Report By Product Creation Date: Descending")
            setProducts(sortedItems);
        } else if (selectedValue === "ascending_amount_sold") {
            const sortedItems = [...products].sort((a, b) =>{
                if (Number.isInteger(a.amountSold) && Number.isInteger(b.amountSold) && a.amountSold !== undefined && b.amountSold !== undefined) {
                
                    return b.amountSold - a.amountSold;
                }
                    else if (a.amountSold) {
                    alert("nope")

                    return -1;
                } else if (b.amountSold) {
                    alert("almost")

                    return 1;
                } else {
                    alert("final")
                    return 0; 
                }
            }); console.log(sortedItems)
            setTitle("Report By Product Sales Quantity: Ascending")
            setProducts(sortedItems);
        } else if (selectedValue === "descending_amount_sold") {
            const sortedItems = [...products].sort((a, b) =>{
                if (Number.isInteger(a.amountSold) && Number.isInteger(b.amountSold) && a.amountSold !== undefined && b.amountSold !== undefined) {
                
                    return a.amountSold - b.amountSold;
                }
                    else if (a.amountSold) {
                    alert("nope")

                    return -1;
                } else if (b.amountSold) {
                    alert("almost")

                    return 1;
                } else {
                    alert("final")
                    return 0; 
                }
            }); console.log(sortedItems)
            setTitle("Report By Product Sales Quantity: Descending")
            setProducts(sortedItems);
        }
    

    }
    

    if (loading) return <p>Loading items...</p>;

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col mt-6 g-2">

                <div className="w-full flex justify-end gap-1 mb-1">

                    <h1 className="text-xl py-0.5 px-2 shadow-sm bg-gray-100">Report:</h1>

                </div>

                <form onSubmit={newReport} className="w-full py-3 px-4 flex gap-6">



                    <select name="date" id="date"
                        className="border-1 border-gray-400"
                        value={selectedValue}
                        onChange={(e) => setSelectedValue(e.target.value)}
                        >
                        <option value="">Select an option</option>
                        <option value="ascending_date">Ascending_date</option>
                        <option value="descending_date">Descending_date</option>
                        <option value="descending_amount_sold">Descending_amount_sold</option>
                        <option value="ascending_amount_sold">Ascending_amount_sold</option>
                    </select>

                    <button type="submit" className="bg-blue-500 text-white px-4">Create new report</button>
                </form>

                <h1 className="pl-4 py-1 font-bold">Report Title: <span className="underline">{title}</span></h1>
                <ul className="p-4 ">
                    <ReportListing productName={"Product Name"} productRating={"Rating"} created="Created" modified="Last Modified" portfolio={"Portfolio"} productPrice={"Price"} amountSold={"Amount Sold"} />
                    {products.map((prop: ProductInterface) => (



                        <ReportListing key={prop.id} productName={prop.productName} productRating={prop.productRating} created={prop.created} modified={prop.modified} portfolio={prop.portfolio?.portfolioName} productPrice={prop.productPrice} amountSold={prop.amountSold} />
                    ))}
                </ul>

            </div>
        </div>
    )
}


export default ReportInfo;