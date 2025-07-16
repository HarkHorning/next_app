import React from "react";
import Header from "./Header";
import SearchBar from "./miniComponents/SearchBar";
import SigninCartLinks from "./miniComponents/SigninCartLinks";

export default function NavBar() {

    return (
        <div className="w-full flex justify-between items-center">

            <Header />

            <SearchBar props={"temp"}/>

            <SigninCartLinks />

        </div>
    )
}