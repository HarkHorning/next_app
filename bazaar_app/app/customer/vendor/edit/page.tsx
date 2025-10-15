import EditVendorForm from "@/app/components/forms/EditVendorForm";
import Footer from "@/app/components/header_footer/Footer";
import NavBar from "@/app/components/navigation/NavBar";


export default async function EditVendor() {


    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12">
            
                <EditVendorForm />

            </div>

            <Footer />

        </div>
    )
}