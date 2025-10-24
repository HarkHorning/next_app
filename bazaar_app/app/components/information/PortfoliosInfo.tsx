"use client"

import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface";
import { FormEvent, useEffect, useState } from "react";
import DefaultBTN from "../buttons/DefaultBTN";
import { baseURL, getPortfolioById, universalCustomerId } from "@/api/apiLib";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import Link from "next/link";

interface passVendor {
    vendor: VendorInterface
}

const PortfolioInfo: React.FC<passVendor> = ({vendor}) => {

    const vendorOb: VendorInterface = vendor;

    const [portfolio, setPortfolio] = useState<PortfolioInterface>({});
    const [portfolios, setPortfolios] = useState<PortfolioInterface[]>([]);
    const [refreshEffect, setRefreshEffect] = useState<boolean>(false)
    const [visible, setVisible] = useState('hidden')
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    

    useEffect(() => {

        const url: string = baseURL;
    
        const fetchItems = async () => {
    
            try {
    
                const response = await fetch(`${url}/portfolio/getportfolios?id=${vendorOb.id}`);
    
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: PortfolioInterface[] = await response.json();
                setPortfolios(data);

                // single portfolio
                setPortfolio((port) => ({
                    ...port,
                    vendor: vendorOb
                }))
    
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
            };
        fetchItems();
    }, [refreshEffect]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPortfolio({ ...portfolio, [e.target.name]: e.target.value });
    };

    const createPortfolio = async (event: FormEvent<HTMLFormElement>) => {
            
        if (vendor.customer != null) {
            event.preventDefault();
            try {
                const response = await fetch(`http://localhost:8080/api/portfolio/createportfolio`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(portfolio),
                });

                const data = await response.json();
                console.log('API Response:', data);
                setVisible('hidden')
                refreshEffect ? setRefreshEffect(false) : setRefreshEffect(true)
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        } else {
            alert("An error occured while creating your account.")
        }   
    }

    const deletePortfolio = async(
        // event: FormEvent<HTMLFormElement>, 
        id: number) => {

        // event.preventDefault();

        try {

            const response = await fetch(`${baseURL}/portfolio/deleteportfolio?id=${id}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            
            const data = await response.text()
            alert(data)

            refreshEffect ? setRefreshEffect(false) : setRefreshEffect(true);

        } catch (error) {
            console.error('Error submitting form:', error);
        }

    }

    const showPortfolio = () => {
        if (visible === "hidden") {
            setVisible('visible')
        } else {
            setVisible('hidden')
        }
    }

    return (
        <div className="w-full static m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
            <h1 className="py-2 text-2xl">Your portfolios:</h1>

            <ul className="flex flex-col items-start mb-2 gap-2">
                {
                    portfolios.map((portfolio) => (
                        <div key={portfolio.id} className="w-full flex justify-between">

                            <Link href={
                                {pathname: '/customer/vendor/products', query: {
                                    id: portfolio.id,
                                    itemName: portfolio.portfolioName
                                }}
                                } >
                                {portfolio.portfolioName}
                            </Link>

                            <DefaultBTN clickedFun={() => deletePortfolio(Number(portfolio.id))} btnText="Delete" style="bg-red-500 text-white hover:text-yellow-200" />
                        </div>
                    )) 
                }
            </ul>

            <div>
                <DefaultBTN btnText="Make One" clickedFun={showPortfolio} style="bg-blue-500 text-white hover:text-green-300" />
            </div>

            <form onSubmit={createPortfolio} className={`absolute  ${visible} bg-white px-4 py-2 rounded-sm`}>
                <input 
                    type="text" 
                    name="portfolioName" 
                    id="portfolioName" 
                    value={portfolio.portfolioName}
                    onChange={handleChange}
                    placeholder="Portfolio Name" />
                <button type="submit">Create</button>
            </form>
        </div>
    )
}

export default PortfolioInfo;