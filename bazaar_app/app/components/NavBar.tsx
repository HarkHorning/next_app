import React from "react";
import Header from "./Header";
import SearchBar from "./miniComponents/SearchBar";
import SigninCartLinks from "./miniComponents/SigninCartLinks";

export default async function NavBar() {

    return (
        <div className="w-full flex justify-between items-center p-4 shadow-sm border-b-gray-50 bg-[var(--background_highlight)]">

            <Header />

            <SearchBar props={"temp"}/>

            <SigninCartLinks />

        </div>
    )
}