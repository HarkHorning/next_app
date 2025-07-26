import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import SearchInfo from "./SearchInfo";


export default async function Search() {

    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                <SearchInfo />

            </div>

            <Footer />

        </div>
    )
}