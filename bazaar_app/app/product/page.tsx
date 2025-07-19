"use client"

import React, {useEffect, useState} from "react"

import { useSearchParams  } from "next/navigation";

import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import ProductInfo from "./ProductInfo";

const Product = () => {

    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    return (
    <div className="font-sans flex-col items-center justify-items-center min-h-screen p-4 sm:p-6">
      <main className="w-full flex-col justify-items-center">

        <NavBar />

        <div className="w-11/12">
        
            <ProductInfo props={id} />

        </div>

        <Footer />

      </main>
    </div>
    )
}

export default Product;