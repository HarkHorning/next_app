
import NavBar from "../components/navigation/NavBar"
import Footer from "../components/header_footer/Footer"
import UserInfo from "../components/information/UserInfo"

export default async function Customer() {
   

    return (
        <div className="font-sans flex flex-col items-center justify-between min-h-screen p-4 sm:p-6">
                
                <NavBar />

                <div className="w-11/12">
                
                    <UserInfo />
                
                </div>

                <Footer />

        </div>
    )
}
