
import Footer from "@/app/components/header_footer/Footer";
import NavBar from "@/app/components/navigation/NavBar";
import LoginForm from "../../components/forms/LoginForm";

export default async function Login() {


    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

    
            <NavBar />

            <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                <LoginForm />
            
            </div>

            <Footer />


        </div>
    )
}
