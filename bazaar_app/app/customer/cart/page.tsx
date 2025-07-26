
import Footer from "@/app/components/Footer";
import NavBar from "@/app/components/NavBar";
import CartInfo from "@/app/customer/cart/CartInfo";
import React from "react"


export default async function Cart() {
    
    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12 bg-[var(--background_highlight)] shadow-sm flex justify-center">
            
                <CartInfo />

            </div>

            <Footer />

        </div>
    )
}
