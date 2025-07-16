import React from "react"

interface Context {
    props: any; // stand in
}

const SearchBar: React.FC<Context> = ({props}) => {

    return (
        <form>
            <input type="text" name="" id="" placeholder="What are you looking for?"/>
            <button type="submit">Search</button>
        </form>
    )
}

export default SearchBar;