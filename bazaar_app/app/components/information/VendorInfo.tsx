"use client"

import { baseURL, universalCustomerId, vendorOb } from "@/api/apiLib";
import CustomerNav from "../navigation/CustomerNav";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Tile from "../display/Tile";
import PortfolioInfo from "./PortfoliosInfo";
import Link from "next/link";
import { signinCustomContext } from "@/app/context/Context";


const VendorInfo: React.FC = () => {

    const uniCustId: string = universalCustomerId;
    let published: string = "false";
    const url: string = baseURL;
    
    const router = useRouter();

    const { signinInfo } = signinCustomContext();

    const [vendor, setVendor] = useState<VendorInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await fetch(`${url}/vendor/getvendor?id=${uniCustId}`);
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

     const navigateToSignin = () => {
        router.push('/customer/login');
    };

    if (signinInfo === null || signinInfo === undefined || uniCustId !== String(signinInfo)) {

        navigateToSignin()
    }
  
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
    } else if (signinInfo === null || signinInfo === undefined || uniCustId !== String(signinInfo)) {

        return (<div>You must signin</div>)
    }

    if (error) return <p>Error: {error}</p>;
    
    return (
        <div className="w-full flex-col justify-items-center mt-8">
            
            {/* <CustomerNav /> */}

            <div className="w-full flex flex-col m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm gap-2">

                <div className="w-full flex justify-start gap-1 mb-1">

                    <h1 className="text-xl -ml-8 py-0.5 px-2 shadow-sm bg-gray-100">Vendor Account Info:</h1>

                </div>

                <h1 className="py-2 text-2xl">{vendor.shopName}</h1>

                <p>Published: {published}</p>

                <p className="text-lg">{vendor.description}</p>

                <div className="flex gap-4">
                    <Link href={`/customer/vendor/edit?id=${vendor.id}`} className="border rounded-md px-1 w-min my-0.5">Edit</Link>
                    <Link href={`/customer/vendor/report`} className="rounded-md px-2 my-0.5 font-bold text-white bg-foreground">Sales Report</Link>
                </div>
            </div>

            <PortfolioInfo vendor={vendor} />

        </div>
    )
}

export default VendorInfo;