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
                className="w-full border border-amber-500 rounded-l-sm px-2 py-1"
                type="text" 
                name="filter" 
                id="filter" 
                value={filter}
                onChange={changeFilter}
                placeholder="What are you looking for?"/>

            <button 
                type="submit"
                className="bg-amber-600 px-2 text-white font-bold rounded-r-sm">Search</button>

        </form>
    )
}

export default SearchBar;