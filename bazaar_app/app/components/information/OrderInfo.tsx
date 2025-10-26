'use client'

import { baseURL, universalCustomerId } from "@/api/apiLib";
import { signinCustomContext } from "@/app/context/Context";
import { OrderedCartInterface } from "@/app/types/modelInter/orderedCartInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";


const OrderInfo: React.FC = () => {

    const id: string = universalCustomerId;
    const url: string = baseURL;

    const [order, setOrder] = useState<OrderedCartInterface[]>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { signinInfo } = signinCustomContext();
    const router = useRouter();

    useEffect(() => {
        const fetchItems = async () => {
          try {

                if (signinInfo === null || signinInfo === undefined || id !== String(signinInfo)) {

                    router.push("/customer/login")
                } else {

                    const response = await fetch(`${url}/ordered/cart?id=${id}`);

                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const data: OrderedCartInterface[] = await response.json();
                    setOrder(data);

                }
          } catch (err: any) {
              setError(err.message);
          } finally {
              setLoading(false);
          }
        };
        fetchItems();
    }, []);

    order?.forEach((i) => (
        console.log(i.orderTrackingNumber)
    ))
    
    
    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;
    if (order === undefined) { return <p>No Carts</p>}

    return (
        <div className="w-11/12 flex-col justify-items-center mt-8">

            <div className="w-max">

            <h1 className="text-2xl mb-2">Your orders:</h1>

            <ul>
                {order?.map((cart) => (
                    <div key={cart?.id} className="mb-6 border p-4">

                        <h1 className="font-black">Tracking Number: {cart?.orderTrackingNumber}</h1>
                        <h1 className="font-black mb-2">Status: {cart?.status}</h1>

                        <ul>
                            {cart?.orderedCartItems?.map((item) => (
                                <Link key={item?.id} href={`/product?id=${item?.product?.id}`} className="flex w-min">
                                    <img 
                                        src={`${item?.product?.productURL}`}
                                        alt="image"
                                        className="object-cover bg-white rounded-md mb-1" />
                                    
                                    <div className="flex justify-between pb-2">
                                        <h2 className="text-md font-semibold pl-4 ">{item?.product?.productName}</h2>
                                        <p className="text-md font-semibold px-3 text-green-700">${item?.product?.productPrice}</p>
                                    </div>
                                </Link>
                            ))}
                        </ul>
                    </div>
                ))}
            </ul>

            </div>
        </div>
    )
}

export default OrderInfo;