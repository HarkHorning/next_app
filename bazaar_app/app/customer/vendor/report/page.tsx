import Footer from "@/app/components/header_footer/Footer";
import ReportInfo from "@/app/components/information/ReportInfo";
import NavBar from "@/app/components/navigation/NavBar";

export default async function Report() {
    
    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">

            <NavBar />

            <div className="w-11/12 bg-[var(--background_highlight)] shadow-sm flex justify-center mt-2">
            
                <ReportInfo />

            </div>

            <Footer />

        </div>
    )
}