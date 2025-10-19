
import Footer from "@/app/components/header_footer/Footer";
import NavBar from "@/app/components/navigation/NavBar";
import CartInfo from "@/app/components/information/CartInfo";
import React from "react"
import { getSession, setAuthCookies } from "@/app/api/Cookies";


export default async function Cart() {
    
    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12 bg-[var(--background_highlight)] shadow-sm flex justify-center mt-2">
            
                <CartInfo
                //  func={setCookie} 
                 />

            </div>

            <Footer />

        </div>
    )
}
