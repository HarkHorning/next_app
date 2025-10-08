"use client"

import { universalCustomerId, vendorOb } from "@/api/apiLib";
import CustomerNav from "../navigation/CustomerNav";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Tile from "../display/Tile";
import PortfolioInfo from "./PortfoliosInfo";


const VendorInfo: React.FC = () => {

    const uniCustId: string = universalCustomerId;
    let published: string = "false";
    
    const router = useRouter();

    const [vendor, setVendor] = useState<VendorInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/vendor/getvendor?id=${uniCustId}`);
                const data: VendorInterface = await res.json();

                // const data: VendorInterface | undefined = await vendorOb;

                setVendor(data)

                published = vendor?.published ? "true" : "false";
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);


    const navigateToCreateVendor = () => {
        router.push('/customer/vendor/create');
    };
  
    if (loading) return <p>Loading items...</p>;
    
    if (vendor == null) {

        navigateToCreateVendor()

    return (
            <div className="w-full flex-col justify-items-center mt-8">
                {/* <CustomerNav /> */}
                <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
                    <h1 className="py-2 text-2xl">No account</h1>
                </div>
            </div>
        )
    }

    if (error) return <p>Error: {error}</p>;
    
    return (
        <div className="w-full flex-col justify-items-center mt-8">
            
            {/* <CustomerNav /> */}

            <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                <h1 className="py-2 text-2xl">Account Info: {vendor.shopName}</h1>

                <p>Published: {published}</p>

            </div>

            <PortfolioInfo vendor={vendor} />
        </div>
    )
}

export default VendorInfo;