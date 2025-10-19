import Footer from "../components/header_footer/Footer";
import OrderInfo from "../components/information/OrderInfo";
import NavBar from "../components/navigation/NavBar";

export default async function Orders() {

    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">
            
            <NavBar />

            <div className="w-full m-8 bg-[var(--background_highlight)] shadow-sm">
            
                <OrderInfo />

            </div>

            <Footer />

        </div>

    )
}