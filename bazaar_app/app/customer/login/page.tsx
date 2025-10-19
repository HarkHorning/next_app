
import Footer from "@/app/components/header_footer/Footer";
import NavBar from "@/app/components/navigation/NavBar";
import LoginForm from "../../components/forms/LoginForm";
// import { endCookie, getSession, setAuthCookies } from "@/app/api/Cookies";
// import { signinCustomContext } from "@/app/context/Context";


// export const setCookie = async (id: number, username: string, password: string): Promise<void> => {
//     console.log("Testing difasndiadsnfa")
//     await setAuthCookies(id, username, password)
// }

// export const getCookie = async () => {
//     return await getSession()
// }

// export const getCookieId = async () => {
//     const sesh = await getSession()
//     return await sesh?.user?.id;
// }

// export const getCookieId2 = async () => {
//     const sesh = await getSession()
//     return await sesh;
// }

// export const endSession = async () => {
//     await endCookie();
// }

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
