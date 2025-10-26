'use client'

import { userInfo } from "@/api/apiLib";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { useEffect, useState } from "react";

const CustomerInfoComp: React.FC = () => {

    const [customer, setCustomer] = useState<CustomersInterface>({})
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
            const fetchItems = async () => {
              try {
    
                  const user = await userInfo();
                  setCustomer(user);
    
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
        <div className="w-max py-8 px-6 bg-[var(--background_highlight)] shadow-md">

            <div className="flex gap-2">

                <img 
                    src={`https://picsum.photos/200/300?grayscale`} 
                    alt="  Avatar"
                    className="w-42 h-42 rounded-full bg-amber-200" />
                        
                <div className="grid px-4">
                    <p className="px-1"></p>

                </div>
            </div>

            <h1 className="py-2 text-2xl">Account Info:</h1>

            <h2 className="py-2">Username: {customer.username}</h2>
            <p className="py-2">First name: {customer.firstName}</p>
            <p className="py-2">Last name: {customer.lastName}</p>
            <p className="py-2">Phone number: {customer.phone}</p>
            <p className="py-2">Address: {customer.address}</p>

        </div>
    )
}

export default CustomerInfoComp;