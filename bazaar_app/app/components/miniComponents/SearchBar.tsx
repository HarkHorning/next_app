'use client'

import React, { FormEvent, useState } from "react"
import { useRouter } from 'next/navigation'

const SearchBar: React.FC = () => {
    
    const router = useRouter()

    const [filter, setFilter] = useState<string>('');

    const changeFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilter( e.target.value )
    }

    const startSearch = async (event: FormEvent<HTMLFormElement>) => {
                
        event.preventDefault();
        router.push(`/search?filter=${filter}`)
    }

    return (
        <form 
            onSubmit={startSearch} 
            className="w-1/2 flex ">

            <input 
                className="w-full bg-gray-600 border border-gray-300 border-r-0 rounded-l-sm px-2 py-1 placeholder-gray-300 text-white"
                type="text" 
                name="filter" 
                id="filter" 
                value={filter}
                onChange={changeFilter}
                placeholder="What are you looking for?"/>

            <button 
                type="submit"
                className="px-2 py-0.5 bg-gray-600 text-white font-bold rounded-r-sm border border-gray-300 border-l-0">
                    <svg height="35" width="35" xmlns="http://www.w3.org/2000/svg" className="">
                        <image height="35" width="35" href="/search_box.svg" />
                    </svg>
                </button>

        </form>
    )
}

export default SearchBar;