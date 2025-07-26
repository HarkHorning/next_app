
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import ProductInfo from "./ProductInfo";

export default async function Product() {
    
    
    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12 bg-[var(--background_highlight)] shadow-sm">
            
                <ProductInfo />

            </div>

            <Footer />

        </div>
    )
}
