import { ListingsInterface } from "@/app/types/listingsInterface"
import Link from "next/link";


export default async function SearchInfo() {

    const tempSearchString: string = "d";

    const res = await fetch(`http://localhost:8080/api/search/searchfor?filter=${tempSearchString}`);

    const listings: ListingsInterface[] = await res.json();

    return (
        <div>

            <ul>
                {listings.map((listing: any) => (
                    <Link 
                        key={listing.id} 
                        href={`/product?id=${listing.id}`}
                        className="hover:shadow-md pb-1 rounded-md bg-[var(--background_highlight)] "
                    >
                        <div 
                        className="flex flex-col gap-2"
                        >
                            <img 
                                src={`https://picsum.photos/seed/picsum/200/300`}
                                alt="image"
                                className="h-56 object-cover w-full bg-gray-100 rounded-md" />
                            
                            <h2 className="text-xl px-2">{listing.productName}</h2>
                            <div className="flex w-full justify-between mb-3">
                                <p className="px-2">${listing.productPrice}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </ul>
        </div>
    )
}