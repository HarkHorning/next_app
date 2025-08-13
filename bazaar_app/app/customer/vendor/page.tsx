import Footer from "@/app/components/Footer";
import NavBar from "@/app/components/NavBar";
import VendorInfo from "./VendorInfo";


export default async function VendorAccount() {


    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12">
            
                <VendorInfo />

            </div>

            <Footer />

        </div>
    )
}