'use client'


import { useSearchParams } from "next/navigation";
// import { searchProducts } from "@/api/apiLib";
import { ListingsInterface } from "@/app/types/modelInter/listingsInterface"
import Link from "next/link";
import { useEffect, useState } from "react";



const SearchInfo: React.FC = () => {

    const searchParams = useSearchParams();
    const filter = searchParams.get('filter');

    const [listings, setListings] = useState<ListingsInterface[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        const fetchItems = async () => {

            try {

                console.log(filter, listings)

                const response = await fetch(`http://localhost:8080/api/search/searchfor?filter=${filter}`);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data: ListingsInterface[] = await response.json();
                setListings(data);

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
            };
        fetchItems();
    }, []);

    return (
        <div>

            <ul className="flex flex-col gap-2">

                {listings.map((listing: any) => (
                    
                    <Link 
                        key={listing.id} 
                        href={`/product?id=${listing.id}`}
                        className=" pb-1 rounded-md bg-[var(--background_highlight)] "
                    >
                        
                        <div 
                            className="flex gap-2">
                            
                            <img 
                                src={`${listing?.productURL}`}
                                alt="image"
                                className="max-h-54 max-w-54 object-cover w-full bg-gray-100 rounded-md" />
                            
                            <div className="w-full">
                                <div className="flex w-full justify-between mb-3 text-lg">
                                    <h2 className="font-bold px-2">{listing.productName}</h2>
                                    <p className="px-2">${listing.productPrice}</p></div>

                                <p className="px-2">${listing.description}</p>
                            </div>

                        </div>

                    </Link>
                ))}
            </ul>
        </div>
    )
}

export default SearchInfo;