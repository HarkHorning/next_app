'use client'

import React, { FormEvent, useState } from "react"
import { useRouter } from 'next/navigation'
import { revalidateMyPath } from "../serverside/RevalidatePath"


const SearchBar: React.FC = () => {
    
    const router = useRouter()

    const [filter, setFilter] = useState<string>('');

    const changeFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilter( e.target.value )
    }

    // const handleRevalidate = async (path: string) => {
    //         await revalidateMyPath(path);
    // };

    const startSearch = async (event: FormEvent<HTMLFormElement>) => {
                
        event.preventDefault();

        router.push(`/search?filter=${filter}`)
        // {
        // router.push({pathname: "/search",
        //     query: { filter: filter },
        //     });
    }

    return (
        <form 
            onSubmit={startSearch} 
            className="w-1/2 flex ">

            <input 
                className="w-full bg-[var(--background)] rounded-l-sm pl-3 py-1 placeholder-foreground text-foreground"
                type="text" 
                name="filter" 
                id="filter" 
                value={filter}
                onChange={changeFilter}
                placeholder="What are you looking for?"/>

            <button 
                type="submit"
                className="px-2 py-0.5 bg-foreground text-foreground font-bold rounded-r-sm ">
                    <svg height="38" width="38" xmlns="http://www.w3.org/2000/svg" className="">
                        <image height="38" width="38" href="/search_box.svg" />
                    </svg>
                </button>

        </form>
    )
}

export default SearchBar;