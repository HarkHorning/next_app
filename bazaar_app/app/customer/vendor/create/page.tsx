import CreateVendorForm from "@/app/components/forms/CreateVendorForm";
import Footer from "@/app/components/header_footer/Footer";
import NavBar from "@/app/components/navigation/NavBar";


export default async function Orders() {

    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">
            
            <NavBar />

            <div className="w-11/12 bg-[var(--background_highlight)] shadow-sm">
            
                <CreateVendorForm />

            </div>

            <Footer />

        </div>

    )
}