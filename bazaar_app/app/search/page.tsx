import Footer from "../components/header_footer/Footer";
import NavBar from "../components/navigation/NavBar";
import SearchInfo from "../components/information/SearchInfo";
import { Suspense } from "react";


export default async function Search() {

    return (
        <Suspense fallback={<div>Loading search results...</div>}>
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-full m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                <SearchInfo />

            </div>

            <Footer />

        </div>
        </Suspense>
    )
}