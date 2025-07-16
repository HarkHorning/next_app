import React from "react"

interface Context {
    props: any; // stand in
}

const SearchBar: React.FC<Context> = ({props}) => {

    return (
        <form className="w-1/2 flex gap-2">
            <input 
            className="w-full border border-amber-500 rounded-sm px-2 py-1"
            type="text" 
            name="" 
            id="" 
            placeholder="What are you looking for?"/>
            <button 
            type="submit">Search</button>
        </form>
    )
}

export default SearchBar;