import React from "react";
import Header from "../header_footer/Header";
import SearchBar from "../miniComponents/SearchBar";
import SigninCartLinks from "../miniComponents/SigninCartLinks";

export default async function NavBar() {

    return (
        <div className="w-full flex justify-between items-center py-3 px-4 shadow-sm border-b-gray-50 bg-[var(--background_highlight)] rounded-lg">

            <Header />

            <SearchBar />

            <SigninCartLinks />

        </div>
    )
}