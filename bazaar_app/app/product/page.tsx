
import NavBar from "../components/navigation/NavBar";
import Footer from "../components/header_footer/Footer";
import ProductInfo from "../components/information/ProductInfo";

export default async function Product() {
    
    
    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12 m-8 bg-[var(--background_highlight)] shadow-sm">
            
                <ProductInfo />

            </div>

            <Footer />

        </div>
    )
}
