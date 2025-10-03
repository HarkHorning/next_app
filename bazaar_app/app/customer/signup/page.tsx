
import NavBar from "@/app/components/navigation/NavBar";
import SignupForm from "../../components/forms/SignupForm";
import Footer from "@/app/components/header_footer/Footer";


export default async function Signup() {

    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

    
            <NavBar />

            <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                <SignupForm />
            
            </div>

            <Footer />

        </div>
    )
}